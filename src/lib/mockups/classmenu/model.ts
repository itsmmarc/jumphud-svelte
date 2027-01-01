/**
 * Draws a textured model with WebGL. The .bin files hold the game's own meshes:
 * a header (vertex count, index count, scale), then 16 bytes per vertex
 * (position, normal, texture position) and the triangles' 16-bit indices.
 */

const vertexShader = `
attribute vec3 position;
attribute vec3 normal;
attribute vec2 uv;
uniform mat3 turn;
uniform float scale;
uniform vec3 camera; // distance, lens, aspect
varying vec3 vNormal;
varying vec3 vPlace;
varying vec2 vUv;

void main() {
    // Source's axes: x toward the viewer, y right, z up
    vec3 place = turn * (position * scale);
    vNormal = turn * normal;
    vPlace = place;
    vUv = uv;
    float away = camera.x - place.x;
    float near = camera.x * 0.2;
    float far = camera.x * 2.0;
    gl_Position = vec4(
        place.y * camera.y / camera.z,
        place.z * camera.y,
        ((far + near) * away - 2.0 * far * near) / (far - near),
        away
    );
}`;

// Like TF2's model panels: a soft key light from the top left, a little light from
// every side, and a rim light from above
const fragmentShader = `
precision highp float;
uniform sampler2D image;
uniform vec3 camera;
varying vec3 vNormal;
varying vec3 vPlace;
varying vec2 vUv;

void main() {
    vec3 normal = normalize(vNormal);
    vec3 view = normalize(vec3(camera.x, 0.0, 0.0) - vPlace);
    vec3 key = normalize(vec3(0.75, -0.45, 0.6));
    float lit = dot(normal, key) * 0.5 + 0.5;
    float shine = pow(max(dot(normal, normalize(key + view)), 0.0), 24.0);
    float rim = pow(1.0 - max(dot(normal, view), 0.0), 4.0) * max(normal.z, 0.0);
    vec3 color = texture2D(image, vUv).rgb * (0.38 + lit * lit * 1.05);
    gl_FragColor = vec4(color + shine * 0.12 + rim * 0.3, 1.0);
}`;

export type Camera = {
    /** From the model's middle, in the game's units */
    distance: number;
    /** The vertical field of view, in degrees */
    fov: number;
};

export type ModelView = {
    /** @param turn a 3x3 matrix, column by column */
    draw: (turn: number[]) => void;
    destroy: () => void;
};

export async function loadModel(
    canvas: HTMLCanvasElement,
    meshUrl: string,
    imageUrl: string,
    camera: Camera,
): Promise<ModelView | null> {
    const image = new Image();
    image.src = imageUrl;
    const [mesh] = await Promise.all([
        fetch(meshUrl).then((response) => response.arrayBuffer()),
        image.decode(),
    ]);

    const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
    if (!gl) return null;

    const program = gl.createProgram();
    for (const [type, source] of [
        [gl.VERTEX_SHADER, vertexShader],
        [gl.FRAGMENT_SHADER, fragmentShader],
    ] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);

    const header = new DataView(mesh);
    const vertexCount = header.getUint32(0, true);
    const indexCount = header.getUint32(4, true);
    const scale = header.getFloat32(8, true);
    const headerSize = 16;
    const vertexSize = 16;

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
        gl.ARRAY_BUFFER,
        new Uint8Array(mesh, headerSize, vertexCount * vertexSize),
        gl.STATIC_DRAW,
    );
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
        gl.ELEMENT_ARRAY_BUFFER,
        new Uint8Array(mesh, headerSize + vertexCount * vertexSize),
        gl.STATIC_DRAW,
    );
    for (const [name, size, type, offset] of [
        ["position", 3, gl.SHORT, 0],
        ["normal", 3, gl.BYTE, 8],
        ["uv", 2, gl.UNSIGNED_SHORT, 12],
    ] as const) {
        const place = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(place);
        gl.vertexAttribPointer(place, size, type, true, vertexSize, offset);
    }

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR,
    );
    gl.enable(gl.DEPTH_TEST);

    const turnPlace = gl.getUniformLocation(program, "turn");
    const cameraPlace = gl.getUniformLocation(program, "camera");
    gl.uniform1f(gl.getUniformLocation(program, "scale"), scale);
    const lens = 1 / Math.tan((camera.fov * Math.PI) / 360);

    return {
        draw(turn) {
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
            gl.uniform3f(
                cameraPlace,
                camera.distance,
                lens,
                canvas.width / canvas.height,
            );
            gl.uniformMatrix3fv(turnPlace, false, turn);
            gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0);
        },
        // Browsers only allow about 16 WebGL canvases at once
        destroy: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
    };
}
