/* The patcher page's builds. An add-on adds one entry to options, and one build for each new combination of options.
   A build's key is the ids of its chosen options, in the order of options, joined by '+'. '' is no option. */
const HFR_CONFIG = {
	version: 'v0.7.0',
	options: [
		{ id: 'textspeed', label: 'Text Speed', description: 'Adds a Text speed option to the game (Standard, 2x, 4x, Instant). Message boxes print faster. Timed text keeps its own pace.' },
		{ id: 'shadows', label: 'Shadows (experimental)', description: 'Adds a Shadows option to the game (Original, Soft, Hard). With Soft or Hard, Link casts a shadow in the shape of his pose, on floors and walls. It can lower the frame rate. You can turn it off in the game.' }
	],
	builds: {
		'': { patch: 'hfr.xdelta', targetMd5: '2ab4eabc111c47d4d1785b7e214886ef', outputName: 'OoT HFR.z64' },
		'textspeed': { patch: 'hfr-textspeed.xdelta', targetMd5: '432b7cd5d9786d1381fc7edb6b52054b', outputName: 'OoT HFR Text Speed.z64' },
		'shadows': { patch: 'hfr-shadows.xdelta', targetMd5: '1d2197b9e2b25487cb9596ae87a17627', outputName: 'OoT HFR Shadows.z64' },
		'textspeed+shadows': { patch: 'hfr-textspeed-shadows.xdelta', targetMd5: '7b75c02216b6e83c6fe5775e4c219fde', outputName: 'OoT HFR Text Speed Shadows.z64' },
	}
};
