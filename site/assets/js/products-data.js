const products = [
    {
        "id": "wall-pull-up-bar",
        "name": {
            "ar": "عقلة حائط",
            "en": "Wall Pull-up Bar"
        },
        "category": {
            "ar": "بارات السحب",
            "en": "Pull-up Bars"
        },
        "price": null,
        "priceLabel": {
            "ar": "السعر حسب القياس",
            "en": "Price depends on size"
        },
        "image": "assets/images/products/wall-pull-up-bar/1.webp?v=146bdefe36f3",
        "description": {
            "ar": "عقلة حائط قوية لتدريب السحب، التعلق، الكور، والمهارات الأساسية. متوفرة بنسختين: Home 60 ببروز 63 سم وSkill 90 ببروز 93 سم من وجه الحائط، حسب المساحة والهدف.",
            "en": "A strong wall-mounted pull-up bar for pulling, hanging, core work, and essential skills. Available as Home 60 with a 63 cm projection or Skill 90 with a 93 cm projection from the wall face."
        },
        "variants": [
            {
                "ar": "Home 60: بروز 63 سم من الحائط",
                "en": "Home 60: 63 cm wall projection",
                "price": null,
                "imageIndex": 2
            },
            {
                "ar": "Skill 90: بروز 93 سم من الحائط",
                "en": "Skill 90: 93 cm wall projection",
                "price": null,
                "imageIndex": 1
            }
        ]
    },
    {
        "id": "monkey-bars",
        "name": {
            "ar": "مونكي بارز",
            "en": "Monkey Bars"
        },
        "category": {
            "ar": "بارات السحب",
            "en": "Pull-up Bars"
        },
        "price": null,
        "priceLabel": {
            "ar": "السعر حسب المقاس",
            "en": "Price depends on size"
        },
        "image": "assets/images/products/monkey-bars/1.webp?v=146bdefe36f3",
        "description": {
            "ar": "مونكي بارز لتدريب القبضة، السحب، التعلق، والتحمل. مناسبة للتجهيزات الخارجية أو ضمن جهاز كاليسثنكس متعدد.",
            "en": "Monkey bars for grip strength, pulling, hanging, and endurance. Suitable for outdoor setups or as part of a multi rig."
        },
        "variants": [
            {
                "ar": "قياس حسب الطلب",
                "en": "Custom size",
                "price": null
            }
        ]
    },
    {
        "id": "steel-wood-parallettes",
        "name": {
            "ar": "باراليتس حديد بمقبض خشب",
            "en": "Steel Parallettes with Wooden Grip"
        },
        "category": {
            "ar": "باراليتس",
            "en": "Parallettes"
        },
        "price": null,
        "priceLabel": {
            "ar": "السعر حسب القياس",
            "en": "Price depends on size"
        },
        "image": "assets/images/products/steel-wood-parallettes/1.webp?v=146bdefe36f3",
        "description": {
            "ar": "باراليتس بقاعدة حديد قوية ومقبض خشب مريح، مناسب للضغط، L-sit، البلانش، والهاندستاند.",
            "en": "Parallettes with a strong steel base and comfortable wooden grip, suitable for push-ups, L-sits, planche work, and handstands."
        },
        "variants": [
            {
                "ar": "قياس صغير",
                "en": "Small size",
                "price": null
            },
            {
                "ar": "قياس وسط",
                "en": "Medium size",
                "price": null
            },
            {
                "ar": "قياس كبير",
                "en": "Large size",
                "price": null
            }
        ]
    },
    {
        "id": "full-wooden-parallettes",
        "name": {
            "ar": "باراليتس خشب كامل",
            "en": "Full Wooden Parallettes"
        },
        "category": {
            "ar": "باراليتس",
            "en": "Parallettes"
        },
        "price": null,
        "priceLabel": {
            "ar": "اسأل عن السعر",
            "en": "Ask for price"
        },
        "image": "assets/images/products/full-wooden-parallettes/1.webp?v=31137885e2b5",
        "description": {
            "ar": "باراليتس خشب كامل بتصميم بسيط ومتين، مناسب لتدريبات التحكم والضغط والمهارات الأساسية.",
            "en": "Full wooden parallettes with a clean and solid design, suitable for control drills, push training, and basic skills."
        },
        "variants": [
            {
                "ar": "قياس ثابت",
                "en": "Standard size",
                "price": null
            }
        ]
    },
    {
        "id": "freestanding-parallel-bars-small",
        "name": {
            "ar": "متوازي حديد صغير",
            "en": "Small Freestanding Parallel Bars"
        },
        "category": {
            "ar": "متوازي وديب بار",
            "en": "Parallel & Dip Bars"
        },
        "price": null,
        "priceLabel": {
            "ar": "اسأل عن السعر",
            "en": "Ask for price"
        },
        "image": "assets/images/products/freestanding-parallel-bars-small/1.webp?v=71705dae19b2",
        "description": {
            "ar": "متوازي حديد صغير، موديل 40 سم: الرقم مقاس اسمي لإطار الماسورة، والارتفاع الفعلي مع القاعدة 43.6 سم. مناسب لتدريبات الديبس، الضغط، الكور، وتمارين التحكم، مع تصميم سهل النقل والتخزين.",
            "en": "Small freestanding parallel bars, 40 cm model: 40 cm is the nominal tube-frame size; the actual height with the base is 43.6 cm. For dips, push training, core work and control exercises, with an easy-to-move design."
        },
        "variants": [
            {
                "ar": "موديل 40 سم (مقاس اسمي) – الارتفاع 43.6 سم",
                "en": "40 cm model (nominal) – 43.6 cm high",
                "price": null
            }
        ]
    },
    {
        "id": "freestanding-parallel-bars-large",
        "name": {
            "ar": "متوازي حديد كبير",
            "en": "Large Freestanding Parallel Bars"
        },
        "category": {
            "ar": "متوازي وديب بار",
            "en": "Parallel & Dip Bars"
        },
        "price": null,
        "priceLabel": {
            "ar": "اسأل عن السعر",
            "en": "Ask for price"
        },
        "image": "assets/images/products/freestanding-parallel-bars-large/1.webp?v=ddfdc393d485",
        "description": {
            "ar": "متوازي حديد كبير، موديل 100 سم: الرقم مقاس اسمي لإطار الماسورة، والارتفاع الفعلي مع القاعدة 103.6 سم. مناسب لتدريبات الديبس، الضغط، الكور، والثبات بارتفاع كامل.",
            "en": "Large freestanding parallel bars, 100 cm model: 100 cm is the nominal tube-frame size; the actual height with the base is 103.6 cm. For full-height dips, push training, core work and hold exercises."
        },
        "variants": [
            {
                "ar": "موديل 100 سم (مقاس اسمي) – الارتفاع 103.6 سم",
                "en": "100 cm model (nominal) – 103.6 cm high",
                "price": null
            }
        ]
    },
    {
        "id": "wall-mounted-dip-bars",
        "name": {
            "ar": "ديب بار حائط",
            "en": "Wall-mounted Dip Bars"
        },
        "category": {
            "ar": "متوازي وديب بار",
            "en": "Parallel & Dip Bars"
        },
        "price": null,
        "priceLabel": {
            "ar": "السعر حسب القياس",
            "en": "Price depends on size"
        },
        "image": "assets/images/products/wall-mounted-dip-bars/1.webp?v=146bdefe36f3",
        "description": {
            "ar": "ديب بار يثبت على الحائط لتدريبات الديبس والضغط والكور، مناسب لمن يريد توفير مساحة على الأرض.",
            "en": "Wall-mounted dip bars for dips, push training, and core work, suitable for saving floor space."
        },
        "variants": [
            {
                "ar": "قياس ثابت",
                "en": "Standard size",
                "price": null
            },
            {
                "ar": "تنفيذ حسب الطلب",
                "en": "Custom build",
                "price": null
            }
        ]
    },
    {
        "id": "gymnastic-rings",
        "name": {
            "ar": "حلقات جمباز",
            "en": "Gymnastic Rings"
        },
        "category": {
            "ar": "حلقات جمباز",
            "en": "Gymnastic Rings"
        },
        "price": null,
        "priceLabel": {
            "ar": "اسأل عن السعر",
            "en": "Ask for price"
        },
        "image": "assets/images/products/gymnastic-rings/1.webp?v=ddfdc393d485",
        "description": {
            "ar": "حلقات جمباز لتدريب السحب، الديبس، التوازن، والثبات العضلي بمرونة عالية.",
            "en": "Gymnastic rings for pulling, dips, balance, and upper-body stability with high training versatility."
        },
        "variants": [
            {
                "ar": "حلقات خشب",
                "en": "Wooden rings",
                "price": null
            }
        ]
    },
    {
        "id": "hand-gripper",
        "name": {
            "ar": "هاند جريبر",
            "en": "Hand Gripper"
        },
        "category": {
            "ar": "إكسسوارات",
            "en": "Accessories"
        },
        "price": null,
        "priceLabel": {
            "ar": "اسأل عن السعر",
            "en": "Ask for price"
        },
        "image": "assets/images/products/hand-gripper/1.webp?v=ddfdc393d485",
        "description": {
            "ar": "هاند جريبر لتقوية القبضة والساعد، مناسب للاعبين الكاليستنكس والتدريب اليومي.",
            "en": "Hand gripper for improving grip and forearm strength, suitable for calisthenics athletes and daily training."
        },
        "variants": [
            {
                "ar": "قياس / مقاومة متوفرة",
                "en": "Available resistance",
                "price": null
            }
        ]
    },
    {
        "id": "jump-rope",
        "name": {
            "ar": "حبل قفز",
            "en": "Jump Rope"
        },
        "category": {
            "ar": "إكسسوارات",
            "en": "Accessories"
        },
        "price": null,
        "priceLabel": {
            "ar": "اسأل عن السعر",
            "en": "Ask for price"
        },
        "image": "assets/images/products/jump-rope/1.webp",
        "description": {
            "ar": "حبل قفز لتدريب الإيقاع والتوافق واللياقة، مع دليل للتدرّج من القفزات البسيطة إلى الجولات المنتظمة. اسأل عن طول الحبل ونوعه وطريقة ضبطه قبل الطلب.",
            "en": "A jump rope for rhythm, coordination and conditioning, with a guide from simple jumps to controlled intervals. Ask about rope length, type and adjustment before ordering."
        },
        "variants": [
            {
                "ar": "النوع المتوفر",
                "en": "Available model",
                "price": null
            }
        ]
    },
    {
        "id": "grip-tape",
        "name": {
            "ar": "جريب تيب",
            "en": "Grip Tape"
        },
        "category": {
            "ar": "إكسسوارات",
            "en": "Accessories"
        },
        "price": null,
        "priceLabel": {
            "ar": "اسأل عن السعر",
            "en": "Ask for price"
        },
        "image": "assets/images/products/grip-tape/1.webp?v=146bdefe36f3",
        "description": {
            "ar": "جريب تيب لتحسين القبضة وتقليل الانزلاق أثناء تمارين البارات والحلقات.",
            "en": "Grip tape for improving grip and reducing slipping during bar and ring training."
        },
        "variants": [
            {
                "ar": "رول جريب تيب",
                "en": "Grip tape roll",
                "price": null
            }
        ]
    },
    {
        "id": "resistance-bands",
        "name": {
            "ar": "حبال مقاومة",
            "en": "Resistance Bands"
        },
        "category": {
            "ar": "إكسسوارات",
            "en": "Accessories"
        },
        "price": null,
        "priceLabel": {
            "ar": "السعر حسب المقاومة",
            "en": "Price depends on resistance"
        },
        "image": "assets/images/products/resistance-bands/1.webp?v=71705dae19b2",
        "description": {
            "ar": "حبال مقاومة تساعدك في العقلة، الإحماء، التدرج، وتمارين المرونة.",
            "en": "Resistance bands for pull-up assistance, warm-up, progression, and mobility work."
        },
        "variants": [
            {
                "ar": "مقاومة خفيفة",
                "en": "Light resistance",
                "price": null
            },
            {
                "ar": "مقاومة متوسطة",
                "en": "Medium resistance",
                "price": null
            },
            {
                "ar": "مقاومة قوية",
                "en": "Heavy resistance",
                "price": null
            }
        ]
    },
    {
        "id": "multi-rig",
        "name": {
            "ar": "جهاز كاليسثنكس متعدد",
            "en": "Calisthenics Multi Rig"
        },
        "category": {
            "ar": "جهاز كاليسثنكس متعدد",
            "en": "Calisthenics Multi Rig"
        },
        "price": null,
        "priceLabel": {
            "ar": "السعر حسب التصميم",
            "en": "Price depends on design"
        },
        "image": "assets/images/products/multi-rig/1.webp?v=71705dae19b2",
        "description": {
            "ar": "جهاز كاليسثنكس متعدد حسب الطلب، يمكن أن يحتوي على عقل، مونكي بارز، ديب بارز، وتجهيزات تدريب متنوعة حسب المساحة والهدف.",
            "en": "A custom calisthenics multi rig that can include pull-up bars, monkey bars, dip bars, and other training stations based on space and goal."
        },
        "variants": [
            {
                "ar": "تصميم حسب المساحة",
                "en": "Space-based design",
                "price": null
            },
            {
                "ar": "تجهيز حديقة / نادي / بيت",
                "en": "Park / gym / home setup",
                "price": null
            }
        ]
    },
    {
        "id": "custom-orders",
        "name": {
            "ar": "طلب تصنيع مخصص",
            "en": "Custom Orders"
        },
        "category": {
            "ar": "تجهيزات مخصصة",
            "en": "Custom Setups"
        },
        "price": null,
        "priceLabel": {
            "ar": "حسب القطعة المطلوبة",
            "en": "Depends on requested item"
        },
        "image": "assets/images/products/custom-orders/1.webp?v=ddfdc393d485",
        "description": {
            "ar": "بدك قطعة غير موجودة؟ أرسل لنا صورة أو وصف أو قياسات المساحة، ونساعدك بتصميم وتنفيذ قطعة مناسبة.",
            "en": "Need a piece that is not listed? Send us a photo, description, or space dimensions, and we will help design and build it."
        },
        "variants": [
            {
                "ar": "قطعة حسب الطلب",
                "en": "Custom equipment",
                "price": null
            }
        ]
    }
];

// WATHBA_NUMBERED_IMAGES_START
// Generated by node scripts/build/product-images.js --write. Edit image files, not this block.
const WATHBA_NUMBERED_IMAGES = {
  "wall-pull-up-bar": [
    {
      "src": "assets/images/products/wall-pull-up-bar/1.webp?v=1459a2c0551c",
      "temporary": false,
      "width": 1600,
      "height": 1200,
      "drawing": true,
      "srcEn": "assets/images/products/wall-pull-up-bar/1-en.webp?v=8cb001cef247",
      "srcset": "assets/images/drawings/pullup-800-v6.webp 800w, assets/images/products/wall-pull-up-bar/1.webp 1600w",
      "srcsetEn": "assets/images/drawings/pullup-en-800-v6.webp 800w, assets/images/products/wall-pull-up-bar/1-en.webp 1600w"
    },
    {
      "src": "assets/images/products/wall-pull-up-bar/2.webp?v=3dc38e3667a2",
      "temporary": false,
      "width": 1400,
      "height": 1400,
      "drawing": true,
      "srcEn": "assets/images/products/wall-pull-up-bar/2-en.webp?v=5a1c4265c23d",
      "srcset": "assets/images/drawings/skill90-720-v6.webp 720w, assets/images/products/wall-pull-up-bar/2.webp 1400w",
      "srcsetEn": "assets/images/drawings/skill90-en-720-v6.webp 720w, assets/images/products/wall-pull-up-bar/2-en.webp 1400w"
    },
    {
      "src": "assets/images/products/wall-pull-up-bar/3.webp?v=93e11faedbd7",
      "temporary": false,
      "width": 1400,
      "height": 1400,
      "drawing": true,
      "srcEn": "assets/images/products/wall-pull-up-bar/3-en.webp?v=ccc0c0121e95",
      "srcset": "assets/images/drawings/home60-720-v6.webp 720w, assets/images/products/wall-pull-up-bar/3.webp 1400w",
      "srcsetEn": "assets/images/drawings/home60-en-720-v6.webp 720w, assets/images/products/wall-pull-up-bar/3-en.webp 1400w"
    }
  ],
  "monkey-bars": [
    {
      "src": "assets/images/products/monkey-bars/1.webp?v=146bdefe36f3",
      "temporary": true,
      "width": 800,
      "height": 1200,
      "srcset": "assets/images/optimized/146bdefe36f3-480.webp 480w, assets/images/products/monkey-bars/1.webp 800w"
    },
    {
      "src": "assets/images/products/monkey-bars/2.webp?v=31137885e2b5",
      "temporary": true,
      "width": 1200,
      "height": 900,
      "srcset": "assets/images/optimized/31137885e2b5-480.webp 480w, assets/images/optimized/31137885e2b5-960.webp 960w, assets/images/products/monkey-bars/2.webp 1200w"
    }
  ],
  "steel-wood-parallettes": [
    {
      "src": "assets/images/products/steel-wood-parallettes/1.webp?v=0673fea07066",
      "temporary": false,
      "width": 1600,
      "height": 1200,
      "drawing": true,
      "srcEn": "assets/images/products/steel-wood-parallettes/1-en.webp?v=8bab10ade814",
      "srcset": "assets/images/drawings/parallettes-800-v6.webp 800w, assets/images/products/steel-wood-parallettes/1.webp 1600w",
      "srcsetEn": "assets/images/drawings/parallettes-en-800-v6.webp 800w, assets/images/products/steel-wood-parallettes/1-en.webp 1600w"
    }
  ],
  "full-wooden-parallettes": [
    {
      "src": "assets/images/products/full-wooden-parallettes/1.webp?v=d526d6908a95",
      "temporary": false,
      "width": 1600,
      "height": 1200,
      "drawing": true,
      "srcEn": "assets/images/products/full-wooden-parallettes/1-en.webp?v=97b57c07fa19",
      "srcset": "assets/images/drawings/wood-parallettes-800-v6.webp 800w, assets/images/products/full-wooden-parallettes/1.webp 1600w",
      "srcsetEn": "assets/images/drawings/wood-parallettes-en-800-v6.webp 800w, assets/images/products/full-wooden-parallettes/1-en.webp 1600w"
    }
  ],
  "freestanding-parallel-bars-small": [
    {
      "src": "assets/images/products/freestanding-parallel-bars-small/1.webp?v=129302a2f58c",
      "temporary": false,
      "width": 1600,
      "height": 1200,
      "drawing": true,
      "srcEn": "assets/images/products/freestanding-parallel-bars-small/1-en.webp?v=0821fe397c17",
      "srcset": "assets/images/drawings/floor-bars-800-v6.webp 800w, assets/images/products/freestanding-parallel-bars-small/1.webp 1600w",
      "srcsetEn": "assets/images/drawings/floor-bars-en-800-v6.webp 800w, assets/images/products/freestanding-parallel-bars-small/1-en.webp 1600w"
    }
  ],
  "freestanding-parallel-bars-large": [
    {
      "src": "assets/images/products/freestanding-parallel-bars-large/1.webp?v=129302a2f58c",
      "temporary": false,
      "width": 1600,
      "height": 1200,
      "drawing": true,
      "srcEn": "assets/images/products/freestanding-parallel-bars-large/1-en.webp?v=0821fe397c17",
      "srcset": "assets/images/drawings/floor-bars-800-v6.webp 800w, assets/images/products/freestanding-parallel-bars-large/1.webp 1600w",
      "srcsetEn": "assets/images/drawings/floor-bars-en-800-v6.webp 800w, assets/images/products/freestanding-parallel-bars-large/1-en.webp 1600w"
    }
  ],
  "wall-mounted-dip-bars": [
    {
      "src": "assets/images/products/wall-mounted-dip-bars/1.webp?v=d3b90008a59c",
      "temporary": false,
      "width": 1600,
      "height": 1200,
      "drawing": true,
      "srcEn": "assets/images/products/wall-mounted-dip-bars/1-en.webp?v=b8e7b3c9ed44",
      "srcset": "assets/images/drawings/wall-dips-800-v6.webp 800w, assets/images/products/wall-mounted-dip-bars/1.webp 1600w",
      "srcsetEn": "assets/images/drawings/wall-dips-en-800-v6.webp 800w, assets/images/products/wall-mounted-dip-bars/1-en.webp 1600w"
    }
  ],
  "gymnastic-rings": [
    {
      "src": "assets/images/products/gymnastic-rings/1.webp?v=c7ec6c1dbd79",
      "temporary": false,
      "width": 1600,
      "height": 1200,
      "drawing": true,
      "srcEn": "assets/images/products/gymnastic-rings/1-en.webp?v=247f9c157ffc",
      "srcset": "assets/images/drawings/rings-800-v6.webp 800w, assets/images/products/gymnastic-rings/1.webp 1600w",
      "srcsetEn": "assets/images/drawings/rings-en-800-v6.webp 800w, assets/images/products/gymnastic-rings/1-en.webp 1600w"
    }
  ],
  "hand-gripper": [
    {
      "src": "assets/images/products/hand-gripper/1.webp?v=ddfdc393d485",
      "temporary": true,
      "width": 1200,
      "height": 675,
      "srcset": "assets/images/optimized/ddfdc393d485-480.webp 480w, assets/images/optimized/ddfdc393d485-960.webp 960w, assets/images/products/hand-gripper/1.webp 1200w"
    },
    {
      "src": "assets/images/products/hand-gripper/2.webp?v=146bdefe36f3",
      "temporary": true,
      "width": 800,
      "height": 1200,
      "srcset": "assets/images/optimized/146bdefe36f3-480.webp 480w, assets/images/products/hand-gripper/2.webp 800w"
    }
  ],
  "jump-rope": [
    {
      "src": "assets/images/products/jump-rope/1.webp?v=71705dae19b2",
      "temporary": true,
      "width": 1200,
      "height": 800,
      "srcset": "assets/images/optimized/71705dae19b2-480.webp 480w, assets/images/optimized/71705dae19b2-960.webp 960w, assets/images/products/jump-rope/1.webp 1200w"
    },
    {
      "src": "assets/images/products/jump-rope/2.webp?v=ddfdc393d485",
      "temporary": true,
      "width": 1200,
      "height": 675,
      "srcset": "assets/images/optimized/ddfdc393d485-480.webp 480w, assets/images/optimized/ddfdc393d485-960.webp 960w, assets/images/products/jump-rope/2.webp 1200w"
    }
  ],
  "grip-tape": [
    {
      "src": "assets/images/products/grip-tape/1.webp?v=146bdefe36f3",
      "temporary": true,
      "width": 800,
      "height": 1200,
      "srcset": "assets/images/optimized/146bdefe36f3-480.webp 480w, assets/images/products/grip-tape/1.webp 800w"
    },
    {
      "src": "assets/images/products/grip-tape/2.webp?v=31137885e2b5",
      "temporary": true,
      "width": 1200,
      "height": 900,
      "srcset": "assets/images/optimized/31137885e2b5-480.webp 480w, assets/images/optimized/31137885e2b5-960.webp 960w, assets/images/products/grip-tape/2.webp 1200w"
    }
  ],
  "resistance-bands": [
    {
      "src": "assets/images/products/resistance-bands/1.webp?v=71705dae19b2",
      "temporary": true,
      "width": 1200,
      "height": 800,
      "srcset": "assets/images/optimized/71705dae19b2-480.webp 480w, assets/images/optimized/71705dae19b2-960.webp 960w, assets/images/products/resistance-bands/1.webp 1200w"
    },
    {
      "src": "assets/images/products/resistance-bands/2.webp?v=ddfdc393d485",
      "temporary": true,
      "width": 1200,
      "height": 675,
      "srcset": "assets/images/optimized/ddfdc393d485-480.webp 480w, assets/images/optimized/ddfdc393d485-960.webp 960w, assets/images/products/resistance-bands/2.webp 1200w"
    }
  ],
  "multi-rig": [
    {
      "src": "assets/images/products/multi-rig/1.webp?v=71705dae19b2",
      "temporary": true,
      "width": 1200,
      "height": 800,
      "srcset": "assets/images/optimized/71705dae19b2-480.webp 480w, assets/images/optimized/71705dae19b2-960.webp 960w, assets/images/products/multi-rig/1.webp 1200w"
    },
    {
      "src": "assets/images/products/multi-rig/2.webp?v=ddfdc393d485",
      "temporary": true,
      "width": 1200,
      "height": 675,
      "srcset": "assets/images/optimized/ddfdc393d485-480.webp 480w, assets/images/optimized/ddfdc393d485-960.webp 960w, assets/images/products/multi-rig/2.webp 1200w"
    }
  ],
  "custom-orders": [
    {
      "src": "assets/images/products/custom-orders/1.webp?v=ddfdc393d485",
      "temporary": true,
      "width": 1200,
      "height": 675,
      "srcset": "assets/images/optimized/ddfdc393d485-480.webp 480w, assets/images/optimized/ddfdc393d485-960.webp 960w, assets/images/products/custom-orders/1.webp 1200w"
    },
    {
      "src": "assets/images/products/custom-orders/2.webp?v=146bdefe36f3",
      "temporary": true,
      "width": 800,
      "height": 1200,
      "srcset": "assets/images/optimized/146bdefe36f3-480.webp 480w, assets/images/products/custom-orders/2.webp 800w"
    }
  ]
};
const WATHBA_CARD_IMAGES = {
  "wall-pull-up-bar": {
    "src": "assets/images/products/wall-pull-up-bar/drawing-card.webp?v=f7951fa12748",
    "temporary": false,
    "drawing": true,
    "width": 800,
    "height": 800,
    "srcEn": "assets/images/products/wall-pull-up-bar/drawing-card-en.webp?v=8e82107d3aad"
  },
  "steel-wood-parallettes": {
    "src": "assets/images/products/steel-wood-parallettes/drawing-card.webp?v=8df17495410e",
    "temporary": false,
    "drawing": true,
    "width": 800,
    "height": 800,
    "srcEn": "assets/images/products/steel-wood-parallettes/drawing-card-en.webp?v=c382cd0b090f"
  },
  "full-wooden-parallettes": {
    "src": "assets/images/products/full-wooden-parallettes/drawing-card.webp?v=67d9722ef436",
    "temporary": false,
    "drawing": true,
    "width": 800,
    "height": 800,
    "srcEn": "assets/images/products/full-wooden-parallettes/drawing-card-en.webp?v=82bf5dac4877"
  },
  "freestanding-parallel-bars-small": {
    "src": "assets/images/products/freestanding-parallel-bars-small/drawing-card.webp?v=4b130841a43e",
    "temporary": false,
    "drawing": true,
    "width": 800,
    "height": 800,
    "srcEn": "assets/images/products/freestanding-parallel-bars-small/drawing-card-en.webp?v=c0d7e1a66ff3"
  },
  "freestanding-parallel-bars-large": {
    "src": "assets/images/products/freestanding-parallel-bars-large/drawing-card.webp?v=1029706f6c9a",
    "temporary": false,
    "drawing": true,
    "width": 800,
    "height": 800,
    "srcEn": "assets/images/products/freestanding-parallel-bars-large/drawing-card-en.webp?v=2d85e363fce9"
  },
  "wall-mounted-dip-bars": {
    "src": "assets/images/products/wall-mounted-dip-bars/drawing-card.webp?v=f21b39c1a39a",
    "temporary": false,
    "drawing": true,
    "width": 800,
    "height": 800,
    "srcEn": "assets/images/products/wall-mounted-dip-bars/drawing-card-en.webp?v=493581f9bc18"
  },
  "gymnastic-rings": {
    "src": "assets/images/products/gymnastic-rings/drawing-card.webp?v=6d5a473f0ad4",
    "temporary": false,
    "drawing": true,
    "width": 800,
    "height": 800,
    "srcEn": "assets/images/products/gymnastic-rings/drawing-card-en.webp?v=de5fd861b9b5"
  }
};
// English pages (lang="en") use the English twin of an image when there is one.
const WATHBA_IMAGES_EN = /^en/i.test(globalThis.document?.documentElement?.lang || '');
const wathbaLocalImage = image => WATHBA_IMAGES_EN && image?.srcEn ? {...image, src: image.srcEn, srcset: image.srcsetEn} : image;
for (const product of products) {
    product.imageFolder = 'assets/images/products/' + product.id + '/';
    product.images = (WATHBA_NUMBERED_IMAGES[product.id] || []).map(wathbaLocalImage);
    product.image = product.images[0]?.src || product.imageFolder + '1.webp';
    product.gallery = product.images.slice(1).map(image => image.src);
    product.cardImage = wathbaLocalImage(WATHBA_CARD_IMAGES[product.id]) || null;
}
// WATHBA_NUMBERED_IMAGES_END

window.WATHBA_PRODUCTS = products;

function getProductImageAttributes(product, index = 0, loading = 'lazy', priority = 'auto') {
    const image = product.images?.[index];
    const dimensions = image && Number.isInteger(image.width) && image.width > 0 && Number.isInteger(image.height) && image.height > 0
        ? ` width="${image.width}" height="${image.height}"` : '';
    const responsive = image?.srcset ? ` srcset="${image.srcset}" sizes="${priority === 'high' ? '(max-width: 1023px) 100vw, 60vw' : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw'}"` : '';
    const drawing = image?.drawing ? ' data-wathba-drawing' : '';
    return `${dimensions}${responsive}${drawing} loading="${loading === 'eager' ? 'eager' : 'lazy'}" decoding="async"${priority === 'high' ? ' fetchpriority="high"' : ''}`;
}

// Product cards and menus show the square product-only drawing when there is one; the product page keeps the full sheet.
function getProductCardView(product) {
    return product.cardImage ? {...product, image: product.cardImage.src, images: [product.cardImage]} : product;
}

function getProductImageAlt(product, lang, index = 0) {
    const name = product.name?.[lang] || product.name?.ar || product[lang] || product.id;
    if (product.images?.[index]?.drawing) return `${lang === 'ar' ? 'مخطط توضيحي' : 'Illustrative drawing'} — ${name}`;
    return product.images?.[index]?.temporary
        ? `${lang === 'ar' ? 'صورة تدريب توضيحية مؤقتة' : 'Temporary illustrative training photo'} — ${name}`
        : name;
}

function getProductImageNotice(product, lang, index = 0) {
    if (!product.images?.[index]?.temporary) return '';
    return `<span class="wathba-temporary-image">${lang === 'ar' ? 'صورة توضيحية مؤقتة' : 'Temporary sample photo'}</span>`;
}

function getProductPageUrl(productId, lang) {
    const productExists = products.some((item) => item.id === productId);
    if (!productExists) return `product.html?id=${encodeURIComponent(productId)}`;
    return `equipment-${encodeURIComponent(productId)}${lang === "en" ? "-en" : ""}.html`;
}

// Every product leads to a relevant learning page or a specific academy section.
// Keep the map explicit so an accessory never claims to have its own full guide.
function getAcademyGuide(productId, lang) {
    const english = lang === "en";
    const guide = (name, anchor = "") => `${name}${english ? "-en" : ""}.html${anchor}`;
    const destinations = {
        "wall-pull-up-bar": guide("academy-first-pull-up"),
        "monkey-bars": guide("academy-monkey-bars"),
        "steel-wood-parallettes": guide("academy-parallettes"),
        "full-wooden-parallettes": guide("academy-parallettes"),
        "freestanding-parallel-bars-small": guide("academy-dips"),
        "freestanding-parallel-bars-large": guide("academy-dips"),
        "wall-mounted-dip-bars": guide("academy-dips"),
        "gymnastic-rings": guide("academy-rings"),
        "resistance-bands": guide("academy-first-pull-up", "#progressions"),
        "hand-gripper": guide("academy-grip"),
        "grip-tape": guide("academy-grip"),
        "jump-rope": guide("academy-jump-rope"),
        "multi-rig": guide("academy", "#custom"),
        "custom-orders": guide("academy", "#custom")
    };

    return destinations[productId] || guide("academy-beginner");
}

function getProductPriceText(product, lang) {
    if (product.price !== null && product.price !== undefined) {
        return `${product.price} JOD`;
    }

    const prices = (product.variants || []).map(v => v.price);
    if (prices.length && prices.every(p => typeof p === 'number' && Number.isFinite(p) && p > 0)) {
        const low = Math.min(...prices), high = Math.max(...prices);
        return low === high ? `${low} JOD` : `${low}–${high} JOD`;
    }

    if (product.priceLabel && product.priceLabel[lang]) {
        return product.priceLabel[lang];
    }

    return lang === "ar" ? "اسأل عن السعر" : "Ask for price";
}
