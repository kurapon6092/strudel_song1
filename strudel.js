$: s("[<cr hh*2> sd ]*2").bank("mpc60").dec('5').gain(0.4)
$: s("misc*8").bank("mpc60").dec('5').gain(0.5)

$: note("<[c2 c3]*4 [bb1 bb2]*4 [f2 f3]*4 [eb2 eb3]*4>")
.sound("gm_synth_bass_1").lpf(800).gain(1.2)

$: n(`<
[~ 0] 2 [0 2] [~ 2]
[~ 0] 1 [0 1] [~ 1]
[~ 0] 3 [0 3] [~ 3]
[~ 0] 2 [0 2] [~ 2]
>*4`).scale("C4:minor")
.sound("gm_synth_strings_1").gain(1.5)

$: n(`<2 ~ [~ 1] ~ 3 ~ [~ 4] ~ 2 ~ [~ 1] ~ 3 ~ [~ 2] ~ 2 ~ [~ 1] ~ 3 ~ [~ 4] ~ 6 ~ [~ 4] ~ 3 ~ [~ 2] ~>*4`).scale("C4:minor").sound("gm_fx_crystal").clip(2).gain(1.2)

$: sound("bd*4, [~ <sd cp>]*2, [~ hh]*4")
.bank("RolandTR909")