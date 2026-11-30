#version 330 core
out vec4 FragColor;
in vec2 TexCoord;

uniform sampler2D screenTex;

// ACES filmic tone mapping curve (Krzysztof Narkowicz's fit)
vec3 tonemapACES(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
    // The accumulated texture stays in linear HDR; conversion happens only for display
    vec3 hdr = texture(screenTex, TexCoord).rgb;
    vec3 ldr = tonemapACES(hdr);
    vec3 srgb = pow(ldr, vec3(1.0 / 2.2)); // gamma correction
    FragColor = vec4(srgb, 1.0);
}
