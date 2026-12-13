# Grok 이미지 프롬프트 (자연어형)

> [illustration_prompts_sd.md](illustration_prompts_sd.md)의 68장을 **Grok(Imagine)용 자연어 문장**으로 옮긴 문서입니다. 파일명은 manifest 키와 같으므로, 생성한 이미지를 `파일명.png`로 저장한 뒤 `node tools/assets.js`를 실행하면 게임에 반영됩니다.

## 사용법

- 프롬프트 입력창에 코드블록 내용을 **통째로** 붙여 넣고, 화면비는 괄호 안 값(**3:4** 또는 **16:9**)으로 선택합니다.
- Grok은 이전 생성 결과를 기억하지 않으므로 **모든 프롬프트에 캐릭터 외형 설명을 매번 포함**했습니다. 외형 문구는 바꾸지 마세요(일관성 유지).
- 가장 먼저 기본 입화 4장을 만들고, 마음에 드는 결과를 **참조 이미지로 업로드**한 뒤 "Keep the same character design" 문구를 앞에 덧붙여 다른 장면을 생성하면 얼굴이 더 안정됩니다.
- 컨디션 차분(`_good`/`_bad`)은 기본 입화를 업로드하고 "Edit this image: ..." 형태로 표정만 바꾸는 편이 일관성이 좋습니다.
- 모든 인물은 **성인(adult)** 설정입니다. 연령 관련 표현을 임의로 바꾸지 마세요.
- 이미지 속 글자는 깨지기 쉬워 모든 프롬프트에 `No text`를 넣었습니다. 글자는 게임 UI로 얹으세요.
- 최종 해상도 업스케일(2160×2880 / 3840×2160)은 별도 업스케일러로 처리합니다.

## 캐릭터 외형 문구 (참고)

- **코토하 (kotoha)**: a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents
- **렌 (ren)**: a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament
- **미오 (mio)**: a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves
- **치사토 (chisato)**: a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura

---

# A. 필수 (27장)

## A-1. 기본 입화 (4장, 3:4)

### `portrait_kotoha.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents. She stands facing the viewer with a gentle warm smile, hands clasped in front of her. Her face is in the upper half of the frame with empty space at the bottom. Simple soft mint and cream gradient background with soft bokeh light particles and rim light. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_ren.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament. She stands facing the viewer with a shy hopeful smile, holding a microphone close to her chest. Her face is in the upper half of the frame with empty space at the bottom. Simple soft lavender and sky-blue gradient background with soft bokeh light particles and rim light. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_mio.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves. She stands facing the viewer with a cool slight smirk, arms crossed. Her face is in the upper half of the frame with empty space at the bottom. Simple dark navy and teal gradient background with soft bokeh light particles and rim light. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_chisato.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura. She stands facing the viewer with a confident bright smile, one hand on her hip. Her face is in the upper half of the frame with empty space at the bottom. Simple warm coral and gold gradient background with soft bokeh light particles and rim light. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

## A-2. 특별 연출 (3장, 16:9)

### `afterparty_accept.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A cozy small izakaya counter at night with no people in the scene: two glasses with a soft glow, string lights outside the window, warm amber lighting, dishes shared between two seats and two empty stools. Intimate, quiet atmosphere, shallow depth of field, cinematic wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `late_night_accept.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. An apartment living room at dawn with no people in the scene: two mugs of tea on a low table, a blanket on the sofa, a window showing a city skyline under the first pale sunrise with a soft pink and blue gradient sky. Calm, hopeful atmosphere, gentle morning light, cinematic wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `promise_accept.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. Two faceless silhouettes standing side by side on a rooftop at sunset, city skyline behind them, long shadows, wind blowing, warm orange and purple sky with lens flare. An emotional, hopeful, romantic but wholesome scene, cinematic wide composition. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

## A-3. 엔딩 (20장, 16:9)

### `ending_kotoha_legend.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents, standing at the center of a grand stage holding a letter and a bouquet, crying tears of joy with a brilliant smile. Golden confetti showers down over a huge crowd with a sea of glowsticks under a dramatic spotlight; an office lanyard, a headset and a laptop subtly in the scene. Emotional climax with mint and cream color accents. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_kotoha_duo.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents, walking side by side with a faceless male silhouette in a suit along a riverside path at golden hour, looking up at him with a soft happy smile. A small independent office sign is visible in the background, warm sunset and a gentle breeze, mint and cream color accents. Romantic but wholesome. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_kotoha_graduate.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents, standing at the doorway of the agency studio holding a bouquet and a bag, looking back over her shoulder with a warm smile. Sunrise light floods in and cherry blossom petals blow in the wind; an office lanyard, a headset and a laptop on a shelf. Hopeful farewell with mint and cream color accents. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_kotoha_midway.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents, leaving the agency building at rainy dusk with a cardboard box and a bag, holding a transparent umbrella and looking back with a sad faint smile. An empty lobby is visible behind her. Blue-gray muted tones, melancholic mood. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_kotoha_burnout.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents, sitting on the floor of a dark room hugging her knees with her head down, face partly hidden, faint tears. The only light is the glow of a monitor; her headset is left on the desk and equipment is unplugged. Cold blue light, quiet despair, desaturated colors. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_ren_legend.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament, standing at the center of a grand stage holding a letter and a bouquet, crying tears of joy with a brilliant smile. Golden confetti showers down over a huge crowd with a sea of glowsticks under a dramatic spotlight; a microphone, sheet music and headphones subtly in the scene. Emotional climax with lavender and sky blue color accents. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_ren_duo.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament, walking side by side with a faceless male silhouette in a suit along a riverside path at golden hour, looking up at him with a soft happy smile. A small independent office sign is visible in the background, warm sunset and a gentle breeze, lavender and sky blue color accents. Romantic but wholesome. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_ren_graduate.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament, standing at the doorway of the agency studio holding a bouquet and a bag, looking back over her shoulder with a warm smile. Sunrise light floods in and cherry blossom petals blow in the wind; a microphone, sheet music and headphones on a shelf. Hopeful farewell with lavender and sky blue color accents. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_ren_midway.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament, leaving the agency building at rainy dusk with a cardboard box and a bag, holding a transparent umbrella and looking back with a sad faint smile. An empty lobby is visible behind her. Blue-gray muted tones, melancholic mood. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_ren_burnout.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament, sitting on the floor of a dark room hugging her knees with her head down, face partly hidden, faint tears. The only light is the glow of a monitor; her headset is left on the desk and equipment is unplugged. Cold blue light, quiet despair, desaturated colors. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_mio_legend.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves, standing at the center of a grand stage holding a letter and a bouquet, crying tears of joy with a brilliant smile. Golden confetti showers down over a huge crowd with a sea of glowsticks under a dramatic spotlight; a gaming keyboard, a trophy and headphones subtly in the scene. Emotional climax with black and teal color accents. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_mio_duo.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves, walking side by side with a faceless male silhouette in a suit along a riverside path at golden hour, looking up at him with a soft happy smile. A small independent office sign is visible in the background, warm sunset and a gentle breeze, black and teal color accents. Romantic but wholesome. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_mio_graduate.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves, standing at the doorway of the agency studio holding a bouquet and a bag, looking back over her shoulder with a warm smile. Sunrise light floods in and cherry blossom petals blow in the wind; a gaming keyboard, a trophy and headphones on a shelf. Hopeful farewell with black and teal color accents. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_mio_midway.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves, leaving the agency building at rainy dusk with a cardboard box and a bag, holding a transparent umbrella and looking back with a sad faint smile. An empty lobby is visible behind her. Blue-gray muted tones, melancholic mood. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_mio_burnout.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves, sitting on the floor of a dark room hugging her knees with her head down, face partly hidden, faint tears. The only light is the glow of a monitor; her headset is left on the desk and equipment is unplugged. Cold blue light, quiet despair, desaturated colors. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_chisato_legend.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura, standing at the center of a grand stage holding a letter and a bouquet, crying tears of joy with a brilliant smile. Golden confetti showers down over a huge crowd with a sea of glowsticks under a dramatic spotlight; fashion garments, a runway and camera flashes subtly in the scene. Emotional climax with coral and gold color accents. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_chisato_duo.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura, walking side by side with a faceless male silhouette in a suit along a riverside path at golden hour, looking up at him with a soft happy smile. A small independent office sign is visible in the background, warm sunset and a gentle breeze, coral and gold color accents. Romantic but wholesome. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_chisato_graduate.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura, standing at the doorway of the agency studio holding a bouquet and a bag, looking back over her shoulder with a warm smile. Sunrise light floods in and cherry blossom petals blow in the wind; fashion garments, a runway and camera flashes on a shelf. Hopeful farewell with coral and gold color accents. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_chisato_midway.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura, leaving the agency building at rainy dusk with a cardboard box and a bag, holding a transparent umbrella and looking back with a sad faint smile. An empty lobby is visible behind her. Blue-gray muted tones, melancholic mood. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `ending_chisato_burnout.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A wide cinematic ending scene showing a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura, sitting on the floor of a dark room hugging her knees with her head down, face partly hidden, faint tears. The only light is the glow of a monitor; her headset is left on the desk and equipment is unplugged. Cold blue light, quiet despair, desaturated colors. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

---

# B. 선택 (41장)

## B-1. 컨디션 차분 입화 (8장, 3:4)

### `portrait_kotoha_good.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents. She stands facing the viewer with a radiant bright smile, sparkling eyes, a light blush and a confident energetic pose. Her face is in the upper half of the frame with empty space at the bottom. Simple soft mint and cream gradient background with glowing sparkles and warm bright lighting. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_kotoha_bad.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 24-year-old adult woman with a short light-brown bob, a small hair clip on one side, soft hazel eyes and a gentle face, wearing a cream cardigan over a white blouse with a thin headset around her neck and small stud earrings, mint-green accents. She stands looking away with tired half-closed eyes, dark circles under her eyes, a slight frown, messy hair strands and one hand on her forehead. Her face is in the upper half of the frame with empty space at the bottom. Simple dim gray background, desaturated colors, cool dim lighting. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_ren_good.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament. She stands facing the viewer with a radiant bright smile, sparkling eyes, a light blush and a confident energetic pose. Her face is in the upper half of the frame with empty space at the bottom. Simple soft lavender and sky-blue gradient background with glowing sparkles and warm bright lighting. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_ren_bad.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament. She stands looking away with tired half-closed eyes, dark circles under her eyes, a slight frown, messy hair strands and one hand on her forehead. Her face is in the upper half of the frame with empty space at the bottom. Simple dim gray background, desaturated colors, cool dim lighting. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_mio_good.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves. She stands facing the viewer with a radiant bright smile, sparkling eyes, a light blush and a confident energetic pose. Her face is in the upper half of the frame with empty space at the bottom. Simple dark navy and teal gradient background with glowing sparkles and warm bright lighting. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_mio_bad.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves. She stands looking away with tired half-closed eyes, dark circles under her eyes, a slight frown, messy hair strands and one hand on her forehead. Her face is in the upper half of the frame with empty space at the bottom. Simple dim gray background, desaturated colors, cool dim lighting. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_chisato_good.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura. She stands facing the viewer with a radiant bright smile, sparkling eyes, a light blush and a confident energetic pose. Her face is in the upper half of the frame with empty space at the bottom. Simple warm coral and gold gradient background with glowing sparkles and warm bright lighting. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `portrait_chisato_bad.png` (3:4)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A three-quarter-length character portrait of a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura. She stands looking away with tired half-closed eyes, dark circles under her eyes, a slight frown, messy hair strands and one hand on her forehead. Her face is in the upper half of the frame with empty space at the bottom. Simple dim gray background, desaturated colors, cool dim lighting. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

## B-2. 이벤트 일러스트 (27장, 16:9)

### `event_collab_invite.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A dark streaming room at night with no people: a smartphone on the desk showing a glowing direct-message notification, a gaming PC with colorful RGB lighting, a ring light and a headset on the desk. Purple and blue neon lighting, a cozy messy desk, cinematic wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_fan_dm.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A close-up of a smartphone with no people in the scene, showing a long heartfelt message with hearts. Soft warm room lighting, floating heart icons and sparkles, a plush toy and a cup of tea on the desk, pink and warm palette, shallow depth of field. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_gear_trouble.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A condenser microphone with visible noise waves and electric sparks, an audio interface with red warning lights and tangled cables in a streaming room, no people. Dramatic red and blue lighting, tense atmosphere, dynamic angle. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_superchat.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A giant streaming screen flooded with colorful red, orange and yellow superchat messages, coins and confetti raining down, no people. Golden glow, celebratory chaotic energy, dynamic composition, vibrant colors. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_clip_viral.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. Many floating smartphone and monitor screens showing a video with surging view counters and share icons, speed lines and glowing rising graphs, no people. Social-media vibes, cyan and magenta neon, dynamic composition. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_afterparty.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A quiet night street after a stream with no people: a glowing izakaya lantern, warm light spilling on wet pavement, a small signboard and two long shadows on the ground. Nostalgic mood, cinematic wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_anti_comment.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A streaming monitor with dark, ominous shadowy comment bubbles creeping over the screen and one faint empty chair, no people. Cold blue gloomy lighting, dark vignette, uneasy atmosphere, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_sleepy.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A desk at night with empty energy drink cans, cold coffee, stacked papers and a dim monitor glow, a clock showing a late hour, no people. Tired atmosphere, cool desaturated blue light, shallow depth of field. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_sponsor.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A modern office meeting room with no people: a glass table with a product box and contract documents, a laptop showing a business email, a city skyline in the window. Clean bright lighting, professional atmosphere, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_accident.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A computer monitor showing a screen-share window with an embarrassing exposed desktop, red error pop-ups and a large cursor, with cartoon sweat drops and shock lines floating around, no people. Comical, dramatic lighting, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_rival.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. Two spotlights facing each other across a dark stage with a smartphone in the center showing a challenge message, flames and electric sparks between the two sides, no people. Dramatic red and blue contrast, dynamic composition. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_fan_meeting.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A small cozy event hall prepared for a fan meeting with no people: rows of chairs, a handmade banner, penlights placed on the seats, warm stage light and balloons. Anticipation, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_birthday.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A streaming room decorated for a birthday with no people: a large cake with lit candles, streamers and balloons, confetti in the air, a monitor showing a flood of celebration comments. Warm golden light, joyful mood, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_fan_art.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A tablet on a desk displaying a colorful fan illustration of an idol, sparkles around it, a plush toy and a cup of tea, no people. Warm soft pink light, heartwarming atmosphere, shallow depth of field. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_sns_flame.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A smartphone showing a social-media feed with small flame icons and angry bubbles rising, an orange-red glow flickering at the edges, dark room, no people. Tense atmosphere, close-up. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_rainy_day.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A rainy night city street with neon reflections on wet asphalt and a single transparent umbrella tilted in the foreground, soft glow from shop windows, no people. Romantic, melancholic mood, cinematic wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_late_night.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A quiet office at midnight with no people: two cups of tea on a table, city lights through a large window, a soft desk lamp and an open notebook. Introspective mood, blue and warm orange contrast, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_promise.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. Two faceless silhouettes facing each other on a rooftop at dusk, city lights beginning to glow, soft wind. Serious and tender atmosphere, golden hour, cinematic wide composition. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_slump.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A gray empty streaming room with dull desaturated colors and flat lighting, a repeated pattern of identical sticky notes on the wall, an empty chair and a falling viewer-count graph on the monitor, no people. Stagnant mood, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_tour_offer.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A desk with a nationwide tour map, train tickets, a tour poster and luggage, with a sunny window and a train passing outside, no people. Bright adventurous mood, warm colors, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_junior_advice.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A cozy cafe table with two cups of tea and an open notebook with notes, afternoon sunlight and a small plant, no people. Warm gentle mood, shallow depth of field, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_ren_cover.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament, singing into a studio microphone with a pop filter, eyes closed, wearing headphones, inside a vocal booth with warm light and sheet music, with floating musical notes. Emotional and focused, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_ren_fright.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. a 22-year-old adult woman with long straight silver-lavender hair and a side braid tied with a light-blue ribbon, pale violet eyes and a delicate shy face, slim, wearing a white off-shoulder blouse with a blue ribbon, a pale blue long skirt and a small star hair ornament, standing in the wings backstage with trembling hands clasped around a microphone and an anxious expression, bright stage light visible ahead through the curtains. Tense and vulnerable, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_mio_tourney.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves, holding an invitation card and standing in an esports arena corridor with huge monitors and spotlights behind her. Determined and slightly nostalgic expression, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_mio_awkward.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. a 27-year-old adult woman with short black hair with a teal streak and asymmetrical bangs, sharp amber eyes and a cool calm face, wearing an oversized black hoodie with teal lines, gaming headphones around her neck and fingerless gloves, looking away shyly with a faint blush and rubbing the back of her neck, an awkward expression, in an evening office with soft warm light and a small gift on a table. Wide shot, wholesome. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_chisato_collab.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura, showing off a stylish coordinated outfit on a small runway in a fashion showroom with clothing racks, mirrors and camera flashes, in a confident pose. Wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `event_chisato_viral.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. a 26-year-old adult woman with long wavy honey-blonde-to-coral-pink gradient hair, ruby eyes, a confident glamorous face and glossy lips, wearing a coral cropped jacket over a white top and gold hoop earrings, with a fashion-model aura, lying on a bed at night laughing while looking at a smartphone with surging notifications, a ring light nearby and glowing notification icons around her, with a comical surprised look. Wide shot, playful. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

## B-3. 라이브 연출 (6장, 16:9)

### `live_4.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A small streaming studio set with no people: a ring light and a single microphone stand, a cozy stage with an LED backdrop and a screen with a handful of cheering comments. Warm intimate lighting, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `live_8.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A small live-house venue with a tiny stage and spotlights, audience silhouettes holding penlights and hazy stage smoke, warm purple lighting, seen from the audience in a wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `live_12.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A large concert hall stage seen from the audience: bright spotlight beams, a huge crowd of silhouettes with glowsticks, a giant LED screen, smoke and lasers. Vibrant pink and blue, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `live_16.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A tour stage with wide dynamic lights, flight cases and a tour bus visible backstage, and a crowd with colorful penlights, with no performers in view. Energetic mood, wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `live_20.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. A giant arena stage seen from the back of the crowd, tens of thousands of glowsticks forming a sea of light, massive LED screens and beams of light. Epic scale, cinematic wide shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

### `live_24.png` (16:9)
```
Anime-style official game CG illustration, detailed expressive eyes, soft cinematic lighting, vibrant colors, clean polished finish. An enormous dome stadium full of audience, an ocean of colorful lights, a huge stage with a gigantic screen, fireworks and confetti cannons. Golden climactic glow, ultra-wide cinematic shot. No text, no letters, no watermark, no logo, no extra fingers, no deformed hands.
```

---

## 문제 해결

- 사람이 없어야 하는 장면에 인물이 나오면 프롬프트 끝에 `Absolutely no people, no characters.`를 추가하세요.
- 손이 어색하면 결과 이미지를 업로드하고 "Fix the hands only, keep everything else unchanged"로 수정 요청하세요.
- 얼굴이 캐릭터마다 흔들리면 기본 입화를 참조 이미지로 올리고 "Same character as the reference image"를 앞에 붙이세요.

