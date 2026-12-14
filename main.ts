import { mkdirSync, writeFileSync } from "node:fs";

// LOCK-LOOK: a reusable character-consistency formula (991 chars).
// Original character Momo; covers bible/anchors, shot prompt, continuity,
// voice/lip-sync, QC/export and fixes. Writes exactly this text, no newline.
const FORMULA = "LOCK-LOOK: Momo stays Momo.\n1 BIBLE: sheet=front/side/back,3 faces,2 poses. Anchors,never reword: round face,head:body 1:2,copper bob,left star clip,teal overalls,amber eyes; #0F766E/#F59E0B/#FFF7E6. momo_ref_v1; change=version+reshoot.\n2 PROMPT (blanks only): [momo_ref_v1]+action+camera(lens/angle/move)+place+light+\"flat 2D storybook,clean line\"; negative:\"redesign,extra fingers,text,watermark,style shift\".\n3 CONTINUITY: same seed+ref each shot; LoRA/adapter if supported,else img2img 0.35. Log wardrobe/props/background; cut on action,match eyeline/direction,last frame=next first. Clips 3-5s,small moves.\n4 VOICE: one cloned profile(child,warm,slow),all lines one session,-14 LUFS. Dialogue first,lip-sync phonemes,0.3s pauses; same ambience,one music loop,SFX -18dB.\n5 QC: frame1/mid/last vs bible(clip?eyes?outfit?); deflicker,interpolate,upscale 2x last; export 1080x1920 H.264 24fps.\n6 FIX: drift>raise ref,shorten; outfit>negative it; voice>re-render profile; jitter>lock camera.";

// Gate: UTF-8 text of 1-1000 chars, not only whitespace. Fail loudly here
// instead of submitting an entry the sealed scorer would reject. Count code
// points, not UTF-16 units, so the check matches how a reader counts chars.
const charCount = [...FORMULA].length;
if (charCount < 1 || charCount > 1000 || FORMULA.trim().length === 0) {
  throw new Error(`formula must be 1-1000 non-blank chars, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt (${FORMULA.length} chars)`);
