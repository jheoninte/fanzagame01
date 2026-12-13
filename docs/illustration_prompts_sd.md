# 일러스트 제작 가이드 (Stable Diffusion)

게임에 필요한 이미지 에셋 68장의 파일명 / 크기 / 프롬프트입니다. 모든 인물은 **20세 이상의 가상 인물**입니다.

## 0. 공통 설정

### 권장 모델
- **SDXL 계열 애니메 모델** (Illustrious XL / NoobAI-XL / Animagine XL 4 등). 프롬프트는 이 계열에 맞는 **태그 방식(영어)** 입니다.
- Sampler: Euler a 또는 DPM++ 2M Karras / Steps 28~35 / CFG 4~7

### 크기 (패키지 PC게임용 고해상도)
| 종류 | 생성 크기 | 최종 크기 | 비율 |
|---|---|---|---|
| 입화 (portrait_*) | 960×1280 | **2160×2880** | 3:4 |
| 일러스트 (event / ending / live / 특별연출) | 1280×720 | **3840×2160** | 16:9 |

작업 순서: 생성 → Hires.fix(×1.5, denoise 0.35~0.45) → 업스케일러(4x-UltraSharp 등) → 최종 크기로 리사이즈. 저장은 PNG 권장 (파일명 = `슬롯이름.png`). 용량 제한은 없습니다.

### 공통 품질 문구 (아래 모든 프롬프트 앞에 이미 포함되어 있습니다)
```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors
```

### 공통 네거티브 프롬프트 (모든 이미지에 동일하게 사용)
```
worst quality, low quality, lowres, bad anatomy, bad hands, extra fingers, missing fingers, deformed, blurry, jpeg artifacts, text, watermark, signature, username, logo, cropped, out of frame, child, loli, aged down, teenage, school uniform, nsfw, nude
```
- `child, loli, aged down, teenage, school uniform`은 **성인 캐릭터로 고정하기 위한 필수 항목**입니다. 지우지 마세요.

### 일관성 유지 (가장 중요)
1. 먼저 캐릭터 4명의 **기본 입화**를 확정합니다. 마음에 드는 결과의 **시드와 설정을 기록**하세요.
2. 이후 엔딩/컨디션 차분/이벤트에서 같은 캐릭터를 그릴 때는 **캐릭터 태그 블록을 그대로 복사**하고, 가능하면 **IP-Adapter(얼굴 참조) 또는 캐릭터 LoRA**로 얼굴을 고정합니다.
3. 컨디션 차분(`_good`, `_bad`)은 기본 입화를 **img2img (denoise 0.4~0.5)** 로 표정만 바꾸면 얼굴이 유지됩니다.
4. 캐릭터 구분용 색: 코토하=민트/크림, 렌=라벤더/하늘색, 미오=블랙/틸, 치사토=코랄/골드.

### 캐릭터 태그 블록 (복사해서 사용)

**水無瀬ことは (kotoha)**
```
1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent
```

**星乃れん (ren)**
```
1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament
```

**氷川みお (mio)**
```
1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves
```

**朝比奈ちさと (chisato)**
```
1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura
```

> 매니저(플레이어)는 얼굴을 그리지 않습니다. 필요한 장면에서는 `1other, faceless, silhouette`로 실루엣만 넣습니다.
> 이벤트 일러스트의 상당수는 **어느 캐릭터로 플레이해도 어울리도록 인물 없는 장면**으로 짰습니다.

---

# A. 필수 (27장)

## A-1. 기본 입화 (4장)  생성 960×1280 → 최종 **2160×2880** (3:4)
입화는 화면 하단에 이름표가 겹치므로 **얼굴을 위쪽 2/3에** 두고, 아래쪽 여백을 남깁니다.

### `portrait_kotoha.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 水無瀬ことは 기본 입화

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent, cowboy shot, standing, looking at viewer, gentle warm smile, hands clasped in front, face in upper half of frame, empty space at bottom, simple soft mint and cream gradient background, soft bokeh light particles, rim light, character portrait, game character illustration
```

### `portrait_ren.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 星乃れん 기본 입화

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, cowboy shot, standing, looking at viewer, shy hopeful smile, holding a microphone close to chest, face in upper half of frame, empty space at bottom, simple soft lavender and sky blue gradient background, soft bokeh light particles, rim light, character portrait, game character illustration
```

### `portrait_mio.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 氷川みお 기본 입화

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, cowboy shot, standing, looking at viewer, cool slight smirk, arms crossed, face in upper half of frame, empty space at bottom, simple dark navy and teal gradient background, soft bokeh light particles, rim light, character portrait, game character illustration
```

### `portrait_chisato.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 朝比奈ちさと 기본 입화

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, cowboy shot, standing, looking at viewer, confident bright smile, one hand on hip, face in upper half of frame, empty space at bottom, simple warm coral and gold gradient background, soft bokeh light particles, rim light, character portrait, game character illustration
```

## A-2. 특별 연출 (3장)  생성 1280×720 → 최종 **3840×2160** (16:9)
친밀도 이벤트에서 **"응한다"** 를 고른 결과 화면입니다. 어느 캐릭터로 플레이해도 어울리도록 **실루엣/배경 중심**으로 짰습니다.

### `afterparty_accept.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 둘만의 뒤풀이 (방송 성공 후 밤, 조용한 가게)
- 메모: 사람 없이 "둘이 앉았던 자리"로 분위기를 표현. 캐릭터 얼굴을 넣고 싶으면 4명분 변형을 만들어 슬롯을 캐릭터별로 확장해야 합니다.

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, cozy small izakaya counter at night, two glasses with soft glow, string lights outside the window, warm amber lighting, dishes shared between two seats, two empty stools, intimate quiet atmosphere, shallow depth of field, cinematic composition, wide shot
```

### `late_night_accept.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 밤새 이야기를 들어준 아침

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, apartment living room at dawn, two mugs of tea on a low table, blanket on sofa, window with city skyline and first pale sunrise, soft pink and blue gradient sky, calm hopeful atmosphere, gentle morning light, cinematic wide shot
```

### `promise_accept.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: "앞으로도 곁에" 약속

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1other, faceless, two silhouettes standing side by side on a rooftop at sunset, city skyline, long shadows, wind blowing, warm orange and purple sky, lens flare, emotional hopeful scene, wide shot, romantic but wholesome, cinematic composition
```

## A-3. 엔딩 (20장)  생성 1280×720 → 최종 **3840×2160** (16:9)
캐릭터 4명 × 엔딩 5종. 캐릭터 태그 블록 + 장면 문구 구조입니다. 얼굴 일관성을 위해 IP-Adapter/LoRA 사용을 권장합니다.

### `ending_kotoha_legend.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 水無瀬ことは 전설의 졸업 (대형 무대 중앙, 손에 편지, 기쁨의 눈물)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent, standing at center of a grand stage, holding a letter and a bouquet, tears of joy with a brilliant smile, shower of golden confetti, huge crowd with sea of glowsticks, dramatic spotlight, emotional climax, office lanyard, headset, laptop subtly in scene, mint and cream color accent, wide shot, cinematic composition
```

### `ending_kotoha_duo.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 水無瀬ことは 이인삼각 (독립 후에도 곁에 있는 매니저)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent, walking side by side with 1other faceless male silhouette in suit, riverside path at golden hour, looking up at him with a soft happy smile, small independent office sign in background, warm sunset, gentle breeze, mint and cream color accent, romantic but wholesome, wide shot, cinematic composition
```

### `ending_kotoha_graduate.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 水無瀬ことは 졸업 (새로운 무대로 떠나는 아침)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent, standing at the doorway of the agency studio, holding a bouquet and a bag, looking back over shoulder with a warm smile, sunrise light flooding in, cherry blossom petals in the wind, office lanyard, headset, laptop on a shelf, hopeful farewell, mint and cream color accent, wide shot, cinematic composition
```

### `ending_kotoha_midway.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 水無瀬ことは 중도 졸업 (사무소를 떠나는 비 오는 저녁)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent, leaving the agency building with a cardboard box and a bag, holding a transparent umbrella, rainy dusk, looking back with a sad faint smile, empty lobby behind, blue gray muted tones, melancholic mood, wide shot, cinematic composition
```

### `ending_kotoha_burnout.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 水無瀬ことは 번아웃 (불 꺼진 방에서 혼자)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent, sitting on the floor of a dark room hugging knees, head down, face partly hidden, faint tears, only light from a monitor glow, headset left on the desk, unplugged equipment, cold blue light, quiet despair, desaturated colors, wide shot, cinematic composition
```

### `ending_ren_legend.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 星乃れん 전설의 졸업 (대형 무대 중앙, 손에 편지, 기쁨의 눈물)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, standing at center of a grand stage, holding a letter and a bouquet, tears of joy with a brilliant smile, shower of golden confetti, huge crowd with sea of glowsticks, dramatic spotlight, emotional climax, microphone, sheet music, headphones subtly in scene, lavender and sky blue color accent, wide shot, cinematic composition
```

### `ending_ren_duo.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 星乃れん 이인삼각 (독립 후에도 곁에 있는 매니저)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, walking side by side with 1other faceless male silhouette in suit, riverside path at golden hour, looking up at him with a soft happy smile, small independent office sign in background, warm sunset, gentle breeze, lavender and sky blue color accent, romantic but wholesome, wide shot, cinematic composition
```

### `ending_ren_graduate.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 星乃れん 졸업 (새로운 무대로 떠나는 아침)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, standing at the doorway of the agency studio, holding a bouquet and a bag, looking back over shoulder with a warm smile, sunrise light flooding in, cherry blossom petals in the wind, microphone, sheet music, headphones on a shelf, hopeful farewell, lavender and sky blue color accent, wide shot, cinematic composition
```

### `ending_ren_midway.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 星乃れん 중도 졸업 (사무소를 떠나는 비 오는 저녁)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, leaving the agency building with a cardboard box and a bag, holding a transparent umbrella, rainy dusk, looking back with a sad faint smile, empty lobby behind, blue gray muted tones, melancholic mood, wide shot, cinematic composition
```

### `ending_ren_burnout.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 星乃れん 번아웃 (불 꺼진 방에서 혼자)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, sitting on the floor of a dark room hugging knees, head down, face partly hidden, faint tears, only light from a monitor glow, headset left on the desk, unplugged equipment, cold blue light, quiet despair, desaturated colors, wide shot, cinematic composition
```

### `ending_mio_legend.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 氷川みお 전설의 졸업 (대형 무대 중앙, 손에 편지, 기쁨의 눈물)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, standing at center of a grand stage, holding a letter and a bouquet, tears of joy with a brilliant smile, shower of golden confetti, huge crowd with sea of glowsticks, dramatic spotlight, emotional climax, gaming keyboard, trophy, headphones subtly in scene, black and teal color accent, wide shot, cinematic composition
```

### `ending_mio_duo.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 氷川みお 이인삼각 (독립 후에도 곁에 있는 매니저)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, walking side by side with 1other faceless male silhouette in suit, riverside path at golden hour, looking up at him with a soft happy smile, small independent office sign in background, warm sunset, gentle breeze, black and teal color accent, romantic but wholesome, wide shot, cinematic composition
```

### `ending_mio_graduate.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 氷川みお 졸업 (새로운 무대로 떠나는 아침)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, standing at the doorway of the agency studio, holding a bouquet and a bag, looking back over shoulder with a warm smile, sunrise light flooding in, cherry blossom petals in the wind, gaming keyboard, trophy, headphones on a shelf, hopeful farewell, black and teal color accent, wide shot, cinematic composition
```

### `ending_mio_midway.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 氷川みお 중도 졸업 (사무소를 떠나는 비 오는 저녁)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, leaving the agency building with a cardboard box and a bag, holding a transparent umbrella, rainy dusk, looking back with a sad faint smile, empty lobby behind, blue gray muted tones, melancholic mood, wide shot, cinematic composition
```

### `ending_mio_burnout.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 氷川みお 번아웃 (불 꺼진 방에서 혼자)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, sitting on the floor of a dark room hugging knees, head down, face partly hidden, faint tears, only light from a monitor glow, headset left on the desk, unplugged equipment, cold blue light, quiet despair, desaturated colors, wide shot, cinematic composition
```

### `ending_chisato_legend.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 朝比奈ちさと 전설의 졸업 (대형 무대 중앙, 손에 편지, 기쁨의 눈물)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, standing at center of a grand stage, holding a letter and a bouquet, tears of joy with a brilliant smile, shower of golden confetti, huge crowd with sea of glowsticks, dramatic spotlight, emotional climax, fashion garments, runway, camera flash subtly in scene, coral and gold color accent, wide shot, cinematic composition
```

### `ending_chisato_duo.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 朝比奈ちさと 이인삼각 (독립 후에도 곁에 있는 매니저)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, walking side by side with 1other faceless male silhouette in suit, riverside path at golden hour, looking up at him with a soft happy smile, small independent office sign in background, warm sunset, gentle breeze, coral and gold color accent, romantic but wholesome, wide shot, cinematic composition
```

### `ending_chisato_graduate.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 朝比奈ちさと 졸업 (새로운 무대로 떠나는 아침)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, standing at the doorway of the agency studio, holding a bouquet and a bag, looking back over shoulder with a warm smile, sunrise light flooding in, cherry blossom petals in the wind, fashion garments, runway, camera flash on a shelf, hopeful farewell, coral and gold color accent, wide shot, cinematic composition
```

### `ending_chisato_midway.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 朝比奈ちさと 중도 졸업 (사무소를 떠나는 비 오는 저녁)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, leaving the agency building with a cardboard box and a bag, holding a transparent umbrella, rainy dusk, looking back with a sad faint smile, empty lobby behind, blue gray muted tones, melancholic mood, wide shot, cinematic composition
```

### `ending_chisato_burnout.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 朝比奈ちさと 번아웃 (불 꺼진 방에서 혼자)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, sitting on the floor of a dark room hugging knees, head down, face partly hidden, faint tears, only light from a monitor glow, headset left on the desk, unplugged equipment, cold blue light, quiet despair, desaturated colors, wide shot, cinematic composition
```

---

# B. 선택 (41장)

## B-1. 컨디션 차분 입화 (8장)  생성 960×1280 → 최종 **2160×2880** (3:4)
기본 입화(`portrait_<id>.png`)를 **img2img (denoise 0.4~0.5)** 로 표정만 바꿔서 만드세요. 얼굴과 의상이 유지됩니다. 기본 프롬프트에서 표정 부분을 아래처럼 바꿉니다.

### `portrait_kotoha_good.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 水無瀬ことは 컨디션 ◎

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent, cowboy shot, standing, looking at viewer, radiant bright smile, sparkling eyes, light blush, confident energetic pose, face in upper half of frame, empty space at bottom, simple soft mint and cream gradient background, glowing sparkles, warm bright lighting, character portrait, game character illustration
```

### `portrait_kotoha_bad.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 水無瀬ことは 컨디션 불량

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 24 years old, short bob cut, light brown hair, small hair clip on one side, hazel eyes, soft gentle face, cream cardigan over white blouse, thin headset around neck, small stud earrings, mint green accent, cowboy shot, standing, looking away, tired half-closed eyes, dark circles under eyes, slight frown, messy hair strands, one hand on forehead, face in upper half of frame, empty space at bottom, simple dim gray background, desaturated colors, cool dim lighting, character portrait, game character illustration
```

### `portrait_ren_good.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 星乃れん 컨디션 ◎

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, cowboy shot, standing, looking at viewer, radiant bright smile, sparkling eyes, light blush, confident energetic pose, face in upper half of frame, empty space at bottom, simple soft lavender and sky blue gradient background, glowing sparkles, warm bright lighting, character portrait, game character illustration
```

### `portrait_ren_bad.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 星乃れん 컨디션 불량

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, cowboy shot, standing, looking away, tired half-closed eyes, dark circles under eyes, slight frown, messy hair strands, one hand on forehead, face in upper half of frame, empty space at bottom, simple dim gray background, desaturated colors, cool dim lighting, character portrait, game character illustration
```

### `portrait_mio_good.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 氷川みお 컨디션 ◎

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, cowboy shot, standing, looking at viewer, radiant bright smile, sparkling eyes, light blush, confident energetic pose, face in upper half of frame, empty space at bottom, simple dark navy and teal gradient background, glowing sparkles, warm bright lighting, character portrait, game character illustration
```

### `portrait_mio_bad.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 氷川みお 컨디션 불량

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, cowboy shot, standing, looking away, tired half-closed eyes, dark circles under eyes, slight frown, messy hair strands, one hand on forehead, face in upper half of frame, empty space at bottom, simple dim gray background, desaturated colors, cool dim lighting, character portrait, game character illustration
```

### `portrait_chisato_good.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 朝比奈ちさと 컨디션 ◎

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, cowboy shot, standing, looking at viewer, radiant bright smile, sparkling eyes, light blush, confident energetic pose, face in upper half of frame, empty space at bottom, simple warm coral and gold gradient background, glowing sparkles, warm bright lighting, character portrait, game character illustration
```

### `portrait_chisato_bad.png`
- 크기: 생성 960×1280 → 최종 **2160×2880** (3:4)
- 장면: 朝比奈ちさと 컨디션 불량

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, cowboy shot, standing, looking away, tired half-closed eyes, dark circles under eyes, slight frown, messy hair strands, one hand on forehead, face in upper half of frame, empty space at bottom, simple dim gray background, desaturated colors, cool dim lighting, character portrait, game character illustration
```

## B-2. 이벤트 일러스트 (27장)  생성 1280×720 → 최종 **3840×2160** (16:9)
이벤트 창 상단에 표시됩니다. 공통 21장은 **인물이 나오지 않거나 실루엣 위주**로 어느 캐릭터에도 어울리게, 캐릭터 한정 6장은 해당 캐릭터를 그립니다.

### `event_collab_invite.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 선배로부터의 심야 콜라보 제안

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, dark streaming room at night, smartphone on desk showing a direct message notification glowing, gaming PC with colorful RGB lighting, ring light, headset on desk, purple and blue neon lighting, cozy messy desk, cinematic wide shot
```

### `event_fan_dm.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 팬의 뜨거운 DM

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, close up of a smartphone showing a long heartfelt message with hearts, soft warm room lighting, floating heart icons and sparkles, plush toy and tea on desk, pink and warm color palette, shallow depth of field
```

### `event_gear_trouble.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 장비 트러블

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, condenser microphone with visible noise waves and electric sparks, audio interface with red warning lights, tangled cables, streaming room, dramatic red and blue lighting, tense atmosphere, dynamic angle
```

### `event_superchat.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 슈퍼챗 대잔치

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, giant streaming screen with colorful red orange yellow superchat messages flooding, coins and confetti raining, golden glow, celebratory chaotic energy, dynamic composition, vibrant colors
```

### `event_clip_viral.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 클립이 대박

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, many floating smartphone and monitor screens showing a video with surging view counters and share icons, speed lines, glowing graphs rising, social media vibes, cyan and magenta neon, dynamic composition
```

### `event_afterparty.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 둘만의 뒤풀이 제안

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, quiet night street after a stream, glowing izakaya lantern, warm light spilling on wet pavement, a small signboard, two long shadows on the ground, nostalgic mood, cinematic wide shot
```

### `event_anti_comment.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 안티 코멘트

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, streaming monitor with dark ominous shadowy comment bubbles creeping over the screen, one faint empty chair, cold blue gloomy lighting, dark vignette, uneasy atmosphere, wide shot
```

### `event_sleepy.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 몸 상태 불량의 신호

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, desk at night with empty energy drink cans, cold coffee, stacked papers, dim monitor glow, tired atmosphere, clock showing late hour, cool desaturated blue light, shallow depth of field
```

### `event_sponsor.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 기업 안건 제안

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, modern office meeting room, glass table with a product box and contract documents, laptop showing a business email, city skyline in the window, clean bright lighting, professional atmosphere, wide shot
```

### `event_accident.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 방송 사고

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, computer monitor showing a screen share window with an embarrassing exposed desktop, red error pop-ups, large cursor, cartoon sweat drops and shock lines floating, comical dramatic lighting, wide shot
```

### `event_rival.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 라이벌의 도발

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, two spotlights facing each other across a dark stage, a smartphone in the center showing a challenge message, flames and electric sparks between the two sides, dramatic red and blue contrast, dynamic composition
```

### `event_fan_meeting.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 팬미팅 제안

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, small cozy event hall prepared for a fan meeting, rows of chairs, handmade banner, penlights placed on seats, warm stage light, balloons, anticipation, wide shot
```

### `event_birthday.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 생일 방송

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, streaming room decorated for a birthday, large cake with lit candles, streamers and balloons, confetti in the air, monitor showing a flood of celebration comments, warm golden light, joyful mood, wide shot
```

### `event_fan_art.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 팬아트가 도착

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, tablet on desk displaying a colorful fan illustration of an idol, sparkles around, a plush and a cup of tea, warm soft pink light, heartwarming atmosphere, shallow depth of field
```

### `event_sns_flame.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: SNS 작은 화제 (소소한 염상)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, smartphone showing a social media feed with small flame icons and angry bubbles rising, orange red glow flickering at the edges, dark room, tense atmosphere, close up
```

### `event_rainy_day.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 비 오는 날의 귀갓길

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, rainy night city street with neon reflections on wet asphalt, a single transparent umbrella tilted in the foreground, soft glow from shop windows, romantic melancholic mood, wide shot, cinematic
```

### `event_late_night.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 심야 상담

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, quiet office at midnight, two cups of tea on a table, city lights through large window, soft desk lamp, a notebook left open, introspective mood, blue and warm orange contrast, wide shot
```

### `event_promise.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: "앞으로도, 곁에서"

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1other, faceless, two silhouettes facing each other on a rooftop at dusk, city lights beginning to glow, soft wind, serious and tender atmosphere, golden hour, wide shot, cinematic composition
```

### `event_slump.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 매너리즘의 벽

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, gray empty streaming room, dull desaturated colors, flat lighting, a repeated pattern of identical sticky notes on the wall, empty chair, falling viewer count graph on monitor, stagnant mood, wide shot
```

### `event_tour_offer.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 전국 투어 제안

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, desk with a nationwide tour map and train tickets, tour poster, luggage, a sunny window with train passing, bright adventurous mood, warm colors, wide shot
```

### `event_junior_advice.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 후배의 상담

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, cozy cafe table with two cups of tea and an open notebook with notes, afternoon sunlight, a small plant, warm gentle mood, shallow depth of field, wide shot
```

### `event_ren_cover.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 렌: "노래해보았다" 의뢰

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, singing into a studio microphone with pop filter, eyes closed, wearing headphones, vocal booth with warm light, sheet music, floating musical notes, emotional and focused, wide shot
```

### `event_ren_fright.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 렌: 무대 전 떨림

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, adult woman, 22 years old, long straight silver lavender hair, side braid with light blue ribbon, pale violet eyes, delicate shy face, slim, white off-shoulder blouse with blue ribbon, pale blue long skirt, small star hair ornament, standing in the wings backstage, trembling hands clasped around a microphone, anxious expression, bright stage light visible ahead through curtains, tense and vulnerable, wide shot
```

### `event_mio_tourney.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 미오: 전 프로로서의 대회 초대

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, holding an invitation card, standing in an esports arena corridor, huge monitors and spotlights behind, determined and slightly nostalgic expression, wide shot
```

### `event_mio_awkward.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 미오: 서투른 감사

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 27 years old, short black hair with a teal streak, asymmetrical bangs, sharp amber eyes, cool calm face, oversized black hoodie with teal lines, gaming headphones around neck, fingerless gloves, looking away shyly with faint blush, rubbing back of neck, awkward expression, evening office, soft warm light, small gift on a table, wide shot, wholesome
```

### `event_chisato_collab.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 치사토: 어패럴 브랜드 콜라보

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, showing off a stylish coordinated outfit on a small runway in a fashion showroom, clothing racks and mirrors, camera flashes, confident pose, wide shot
```

### `event_chisato_viral.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 치사토: 기세로 올렸더니…

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, 1girl, solo, mature female, 26 years old, long wavy hair, honey blonde to coral pink gradient hair, ruby eyes, confident glamorous face, glossy lips, coral cropped jacket over white top, gold hoop earrings, fashion model aura, lying on a bed at night laughing while looking at a smartphone with surging notifications, ring light, comical surprised look, glowing notification icons around, wide shot, playful
```

## B-3. 라이브 연출 (6장)  생성 1280×720 → 최종 **3840×2160** (16:9)
라이브 결과 창 상단에 표시됩니다. 12주 모드는 `live_4`, `live_8`, `live_12`만, 24주 모드는 6장 모두 쓰입니다. 특정 캐릭터가 아니라 **객석에서 본 무대 풍경**이라 모든 캐릭터에 쓸 수 있습니다.

### `live_4.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 미니 방송 이벤트 (4주차)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, small streaming studio set, ring light and a single microphone stand, cozy stage with LED backdrop, a screen with a handful of cheering comments, warm intimate lighting, wide shot
```

### `live_8.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 오프라인 이벤트 (8주차)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, small live house venue, tiny stage with spotlights, audience silhouettes with penlights, hazy stage smoke, warm purple lighting, wide shot from audience view
```

### `live_12.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 대규모 라이브 / 홀 라이브 (12주차)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, large concert hall stage seen from audience, bright spotlight beams, huge crowd silhouettes with glowsticks, giant LED screen, smoke and lasers, vibrant pink and blue, wide shot
```

### `live_16.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 전국 투어 (16주차)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, tour stage with wide dynamic lights, flight cases and a tour bus visible backstage, crowd with colorful penlights, energetic mood, wide shot
```

### `live_20.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 아레나 공연 (20주차)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, giant arena stage seen from the back of the crowd, tens of thousands of glowsticks forming a sea of light, massive LED screens, beams of light, epic scale, wide shot, cinematic
```

### `live_24.png`
- 크기: 생성 1280×720 → 최종 **3840×2160** (16:9)
- 장면: 돔 공연 (24주차)

```
masterpiece, best quality, amazing quality, very aesthetic, absurdres, highres, anime style, official art, game CG, detailed eyes, soft cinematic lighting, vibrant colors, no humans, enormous dome stadium full of audience, ocean of colorful lights, huge stage with gigantic screen, fireworks and confetti cannons, golden climactic glow, ultra wide shot, cinematic
```

---

# 제작 순서 추천
1. 입화 4장 (A-1) → 캐릭터 얼굴/의상을 확정
2. 특별 연출 3장 (A-2)
3. 엔딩 20장 (A-3) — 코토하 5장부터
4. 이벤트 27장 (B-2), 라이브 6장 (B-3)
5. 컨디션 차분 8장 (B-1)

# 넣는 법
`assets/` 아래 아무 폴더에 파일명대로 저장 → `node tools/assets.js` 실행 → 브라우저 새로고침.

# 주의
- `no humans`가 붙은 장면에 사람이 나오면 네거티브에 `1girl, 1boy, person`을 추가하세요.
- 손이 깨지면 Hires.fix 이후 ADetailer(hand)나 인페인트로 손만 다시 그리세요.
- 이미지 안의 글자(간판, 배너)는 AI가 깨뜨리기 쉬워 대부분 글자 없는 구도로 짰습니다. 글자가 필요하면 후보정으로 넣으세요.
