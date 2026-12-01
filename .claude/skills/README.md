# Agent skills

Claude Code loads these skills automatically when working in this repo.

| Skill | Use it for |
|---|---|
| `threejs-scene-setup` | Renderer, camera, render loop, resize, pixel-ratio budget, context loss |
| `threejs-materials-lighting` | Materials, lights, environment lighting, tone mapping |
| `threejs-gltf-loading` | Loading `.glb` models, compression decoders, animations |
| `shader-programming` | GLSL effects (noise, glow, rim light) for a custom `ShaderMaterial` |

They support the planned 3D hero accent (see the improvement plan on the
`portfolio-improvements` branch). The three.js skills target plain three.js; with
React Three Fiber, `<Canvas>` owns the renderer and loop, but the material,
lighting, loader and shader guidance still applies.

## Source

Copied unchanged from
[gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)
at commit `93d39af1870675611f2542b4aa417cd42b2314a0` (2026-11-30), licensed under
Apache-2.0. See `LICENSE-awesome-gamedev-agent-skills` and
`NOTICE-awesome-gamedev-agent-skills`. Some skills mention related skills from
that collection that are not copied here.
