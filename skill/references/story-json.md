# story.json
Top level: `duration`, `fps`, `width`, `height`, `voice` (mp3, drives lips), `music`, `musicVolume`, `srt`, `hideCaptions`, `captionSize`, `font` (ttf), `characters`, `scenes`. Paths are relative to the project folder. Song only: put it in `music`.

**characters.<id>**: `age` child|adult|elder, `gender`, `skin`, `outfit` shirt(default)|panjabi|saree|dress|lehenga, `top`, `bottom`, `accent`, `hair` short|long|bun|cap|veil|turban|bald, `hairColor`, `glasses`, `mustache`, `beard`.

**scene**: `start`, `end`, `set` village|classroom|room|street|stage|custom, `time` day|evening|night|indoor, `camera` close|medium|wide, `shade` left|right|top|bottom, `props` [{type,x,z,scale}], `texts` [{text,x,y (0-1),size,color,at}], `actors`.

**actor**: `id`, `x` (about -5..5), `z`, `pose` idle|talk|wave|dance|walk|cheer|think|point|sit, `mood` happy|sad|angry|surprised, `talk` [[start,end]] in video seconds, `from` + `moveFor` (walk in), `turn`, `look` (per-scene costume override).

Props: tree, house, table, chair, board, window, lamp, books, building. `sit` needs a chair at the same x, z.

# custom.js (new sets and props)
```js
export default ({SETS,PROPS,add,Box})=>{
 PROPS.boat=g=>{add(g,Box(2,.4,.8),'#7a4a2a',0,.2,0)};
 SETS.river={sky:'evening',ground:'#3a7ca5',build(g){add(g,Box(2,.4,.8),'#7a4a2a',3,.2,-3)}};
};
```
