// ================= MISSION DATA =================

// ---- A1: full 3-part investigation (from teacher's source file) ----
const A1_MISSION = {
  type: "multi",
  stages: [
    {
      kind: "quiz",
      label: "เอกสาร 1 / Document 1",
      title: "Camp Schedule",
      instructionTh: "อ่านตารางกิจกรรมค่าย แล้วตอบคำถาม",
      instructionEn: "Read the camp schedule, then answer the questions.",
      table: {
        caption: "THARNTHIP WITTAYAKHOM SCHOOL — SCOUT CAMP, DAY 1 (Jan 25, 1998)",
        headers: ["Time", "Activity", "Place"],
        rows: [
          ["07.30 – 08.00", "Sign Up", "Camp Office"],
          ["08.00 – 08.30", "Flag Time and Prayer", "Parade Ground"],
          ["08.30 – 09.00", "Camp Opening", "Main Field"],
          ["09.00 – 10.00", "Team Games", "Activity Area"],
          ["10.30 – 11.00", "Scout Learning", "Learning Area"],
          ["11.00 – 11.30", "Scout Skills", "Training Ground"],
          ["12.00 – 01.00", "Lunch", "Dining Hall"],
          ["01.00 – 03.00", "Walk in the Forest", "Pine Forest Trail"],
          ["03.00 – 04.30", "Scout Test", "Scout Training Area"],
          ["04.30 – 05.30", "Put Up Tents / Shower", "Campsite"],
          ["05.30 – 06.30", "Dinner", "Dining Hall"],
          ["06.30 – 07.30", "Guest Talk", "Main Hall"],
          ["07.30 – 08.30", "Campfire Show Practice", "Campfire Ground"],
          ["08.30 – 09.00", "Night Prayer and News", "Main Field"],
          ["09.00", "Bedtime", "Campsite"]
        ]
      },
      questions: [
        {
          q: "What time did the camp opening begin?",
          choices: ["07.30 – 08.00", "08.00 – 08.30", "08.30 – 09.00", "09.00 – 10.00"],
          correct: 2,
          hint: "ดูแถวที่สามของตาราง (เวลา 08.30–09.00)"
        },
        {
          q: "Which activity started at 10:30 a.m.?",
          choices: ["Walk in the Forest", "Team Games", "Scout Skills", "Scout Learning"],
          correct: 3,
          hint: "ดูแถวเวลา 10.30–11.00 ในตาราง"
        },
        {
          q: "Where did the students have lunch?",
          choices: ["Dining Hall", "Main Field", "Main Hall", "Campsite"],
          correct: 0,
          hint: "ดูแถวเวลา 12.00–01.00"
        },
        {
          q: "Where was the walk in the forest?",
          choices: ["Activity Area", "Scout Training Area", "Learning Area", "Pine Forest Trail"],
          correct: 3,
          hint: "ดูแถวเวลา 01.00–03.00"
        },
        {
          q: "What time must students go to bed?",
          choices: ["07.30", "08.30", "09.00", "10.00"],
          correct: 2,
          hint: "ดูแถวสุดท้ายของตาราง"
        }
      ]
    },
    {
      kind: "match",
      label: "เอกสาร 2 / Document 2",
      title: "Camp Rules",
      instructionTh: "อ่านกฎของค่าย แล้วหาว่าแต่ละสถานการณ์ทำผิดกฎข้อไหน",
      instructionEn: "Read the camp rules, then find which rule each situation breaks.",
      rules: [
        "Stay with your group.",
        "Keep your tent clean.",
        "Do not play near the river.",
        "Do not go into the forest alone.",
        "Be quiet after 9:00 p.m.",
        "Tell a teacher if you feel sick.",
        "Do not go to the old campsite after 8:00 p.m.",
        "Do not leave the camp at night."
      ],
      situations: [
        {
          text: "It is 10:00 p.m. Ben sings and talks loudly outside his tent.",
          correctRule: "Be quiet after 9:00 p.m.",
          hint: "เกี่ยวกับเวลาที่ต้องเงียบตอนกลางคืน"
        },
        {
          text: "Jack feels sick. He goes to bed but does not tell a teacher.",
          correctRule: "Tell a teacher if you feel sick.",
          hint: "เกี่ยวกับการแจ้งครูเมื่อไม่สบาย"
        },
        {
          text: "At night, Emma leaves her friends. She walks around the camp alone.",
          correctRule: "Stay with your group.",
          hint: "เกี่ยวกับการอยู่กับกลุ่มเสมอ"
        },
        {
          text: "Mike does not clean his tent. His clothes and food are on the floor.",
          correctRule: "Keep your tent clean.",
          hint: "เกี่ยวกับความสะอาดของเต็นท์"
        },
        {
          text: "Lucy and her friends swim and play near the river.",
          correctRule: "Do not play near the river.",
          hint: "เกี่ยวกับการเล่นน้ำใกล้แม่น้ำ"
        }
      ]
    },
    {
      kind: "sequence",
      label: "เอกสาร 3 / Document 3",
      title: "The Northern Daily — Newspaper",
      instructionTh: "อ่านข่าว แล้วเรียงลำดับเหตุการณ์ให้ถูกต้อง",
      instructionEn: "Read the news article, then arrange the events in the correct order.",
      hint: "เริ่มจากกิจกรรมกองไฟก่อน แล้วค่อยดูว่าใครหายไปทีหลัง",
      image: "images/ep1-newspaper.jpg",
      article: `THE NORTHERN DAILY — MONDAY, JANUARY 26, 1998
LOCAL NEWS • CHIANG MAI

STUDENT MISSING AFTER SCHOOL CAMP

CHIANG MAI — A 17-year-old student named Tawan Meesuk went missing at a school
scout camp on Saturday night, January 24. The camp was in a forest near Chiang Mai.

The campfire started at around 8 p.m. All the students sat around the fire. After the
campfire, they went back to their tents. But one student was missing.

"We looked in all the tents, but we could not find the student," said a teacher. Some
students said they saw the student near the campfire.

The teachers and students looked for the missing student that night. The police came
early on Sunday morning. They looked in the forest and on the paths near the camp.
They found a school bag near some trees, but they could not find the student.`,
      events: [
        "The campfire started.",
        "The students returned to their tents.",
        "The teachers searched all the tents.",
        "The police arrived at the camp.",
        "The police found a school bag near some trees."
      ]
    }
  ]
};

// ---- A2: Trail Scout (80–120 words reading) ----
const A2_MISSION = {
  type: "multi",
  stages: [
    {
      kind: "quiz",
      label: "เอกสาร 1 / Document 1",
      title: "Camp Notice Board",
      instructionTh: "อ่านประกาศหน้าค่าย แล้วตอบคำถาม",
      instructionEn: "Read the camp notice board, then answer the questions.",
      table: null,
      text: `CAMP NOTICE BOARD
Scout Camp, Chiang Mai — Night of January 25

Welcome back, scouts. Please read this before lights-out.

1. Stay with your group after dark.
2. Lights-out is at 9:00 PM.
3. Do not walk near the old forest path at night.
4. If you hear your name during the night roll call, do not answer.
   Only a teacher calls names at night.
5. If you feel scared, go to the teacher's tent by the flagpole.

Note: Patrol 7 is not using Tent Block C this year. The block
has been empty since 1998.`,
      questions: [
        {
          q: "What time is lights-out?",
          choices: ["8:00 PM", "9:00 PM", "10:00 PM", "Midnight"],
          correct: 1,
          hint: "ดูข้อ 2 ในประกาศ"
        },
        {
          q: "What should you do if you hear your name called at night?",
          choices: ["Answer loudly", "Walk outside to look", "Do not answer", "Tell your friend first"],
          correct: 2,
          hint: "ดูข้อ 4 ในประกาศ"
        },
        {
          q: "Since when has Tent Block C been empty?",
          choices: ["2020", "1998", "2025", "Last year"],
          correct: 1,
          hint: "ดูโน้ตท้ายประกาศ"
        }
      ]
    },
    {
      kind: "match",
      label: "เอกสาร 2 / Document 2",
      title: "Camp Rules",
      instructionTh: "อ่านกฎของค่าย แล้วหาว่าแต่ละสถานการณ์ทำผิดกฎข้อไหน",
      instructionEn: "Read the camp rules, then find which rule each situation breaks.",
      rules: [
        "Stay with your group after dark.",
        "Lights-out is at 9:00 PM.",
        "Do not walk near the old forest path at night.",
        "If you hear your name at night, do not answer."
      ],
      situations: [
        {
          text: "It is 9:30 PM. Ann is still outside, talking loudly near her tent.",
          correctRule: "Lights-out is at 9:00 PM.",
          hint: "เกี่ยวกับเวลาเงียบ (lights-out)"
        },
        {
          text: "Tom hears someone call his name at midnight. He shouts \"Yes!\" and runs outside.",
          correctRule: "If you hear your name at night, do not answer.",
          hint: "เกี่ยวกับการตอบเสียงเรียกชื่อตอนเที่ยงคืน"
        },
        {
          text: "Mia walks alone on the old forest path after dinner.",
          correctRule: "Do not walk near the old forest path at night.",
          hint: "เกี่ยวกับเส้นทางป่าเก่า"
        }
      ]
    }
  ]
};

// ---- B1: Tracker (150–250 words reading) ----
const B1_MISSION = {
  type: "multi",
  stages: [
    {
      kind: "quiz",
      label: "เอกสาร 1 / Document 1",
      title: "Staff Logbook — Night Shift",
      instructionTh: "อ่านบันทึกเวรกลางคืนของเจ้าหน้าที่ แล้วตอบคำถามเชิงอนุมาน",
      instructionEn: "Read the staff night-shift logbook, then answer the inference questions.",
      table: null,
      text: `STAFF LOGBOOK — NIGHT SHIFT RECORD
Scout Camp, Chiang Mai — January 25, 1998 (transcribed copy)

21:40 — All patrols checked. Six patrols present. Patrol 7's tent
area remains closed for maintenance, as it has been since an
incident years ago that was never fully explained in camp records.

22:05 — A teacher reported hearing a faint voice near the old
forest path, calling a name that did not match any registered
student. Staff searched the area but found nothing unusual.

22:30 — Students were reminded, again, that if they hear their
name called during the night roll call, they must not answer.
Only camp staff conduct the official roll call, and it is always
done by a teacher holding a printed list.

23:00 — One senior teacher requested that Tent Block C, used by
the original Patrol 7, remain permanently off-limits to students,
citing "ongoing safety concerns" rather than any specific
explanation.`,
      questions: [
        {
          q: "Why does the logbook say Patrol 7's tent area is closed?",
          choices: [
            "It is being repainted",
            "For maintenance, linked to an unexplained past incident",
            "Students requested it",
            "It was never built"
          ],
          correct: 1,
          hint: "ดูบรรทัด 21:40 ในบันทึก"
        },
        {
          q: "What can you infer about the voice heard near the forest path?",
          choices: [
            "It was definitely a teacher's joke",
            "It called the name of a registered student",
            "It called a name that did not match any student, which is unexplained",
            "It was just the wind"
          ],
          correct: 2,
          hint: "ดูบรรทัด 22:05"
        },
        {
          q: "Why might the senior teacher avoid giving a specific reason for closing Tent Block C?",
          choices: [
            "Budget cuts",
            "Something may still be unresolved about the past incident",
            "The block is being renovated into a pool",
            "New students are assigned there"
          ],
          correct: 1,
          hint: "ดูบรรทัด 23:00 — สังเกตคำว่า 'ongoing safety concerns'"
        }
      ]
    },
    {
      kind: "match",
      label: "เอกสาร 2 / Document 2",
      title: "Night Shift Conduct Rules",
      instructionTh: "อ่านกฎการปฏิบัติตอนกลางคืน แล้วหาว่าแต่ละสถานการณ์ทำผิดกฎข้อไหน",
      instructionEn: "Read the night-shift conduct rules, then find which rule each situation breaks.",
      rules: [
        "Confirm who is speaking before responding to any voice at night.",
        "Let only staff conduct the official night roll call.",
        "Report unusual sounds to a teacher immediately.",
        "Stay away from Tent Block C at all times."
      ],
      situations: [
        {
          text: "Kett hears his name whispered near the forest. He answers right away without checking who it is.",
          correctRule: "Confirm who is speaking before responding to any voice at night.",
          hint: "เกี่ยวกับการยืนยันแหล่งที่มาของเสียงก่อนตอบ"
        },
        {
          text: "Two students decide to do their own \"name check\" for fun during lights-out, pretending to be staff.",
          correctRule: "Let only staff conduct the official night roll call.",
          hint: "เกี่ยวกับใครเป็นคนทำหน้าที่เรียกชื่อตอนกลางคืน"
        },
        {
          text: "A group of students sneaks into Tent Block C at night to see what's inside.",
          correctRule: "Stay away from Tent Block C at all times.",
          hint: "เกี่ยวกับ Tent Block C"
        }
      ]
    }
  ]
};

// ---- B2: Night Ranger (300–400 words reading) ----
const B2_MISSION = {
  type: "multi",
  stages: [
    {
      kind: "quiz",
      label: "เอกสาร 1 / Document 1",
      title: "Counsellor's Field Notes",
      instructionTh: "อ่านบันทึกภาคสนามของครูที่ปรึกษา แล้วตอบคำถามเชิงตีความ",
      instructionEn: "Read the counsellor's field notes, then answer the interpretive questions.",
      table: null,
      text: `CONFIDENTIAL — COUNSELLOR'S FIELD NOTES
Thonburi Scout Camp, Site B, Night of January 25, 1998
(recovered copy, water-damaged)

I was asked to oversee the evening roll call this year, a task I
had not expected to find unsettling. The format is simple: each
patrol leader counts aloud, and a staff member confirms the
number against the registration list. For six of the seven
patrols, the process went exactly as it should.

Patrol 7, however, has always been treated differently by the
senior staff, though no one has ever explained why in writing.
Tonight, when their count reached eight instead of seven, the
patrol leader froze mid-sentence. I checked the list myself.
Seven names, seven students, all accounted for by sight — except
that an eighth voice had clearly been heard by at least four
witnesses standing nearby.

When I raised the matter with the camp director afterward, he
gave a practiced answer: clerical error, echo off the hillside,
overtired children exaggerating a story. It was the kind of
explanation that technically closes the question without
actually answering it.

I later learned, from an older staff member who has worked here
since the 1990s, that Tent Block C — the block historically
assigned to Patrol 7 — was quietly taken out of use after a 1998
incident involving a missing student. No further detail was
offered, and I did not press for one, though I suspect the two
threads, this year's miscount and that old, unresolved case, are
not as separate as the camp would prefer students to believe.

For now, my official recommendation is procedural only:
reinforce the no-response policy during night roll call, and
continue to treat Tent Block C as off-limits. Anything beyond
that falls outside what I am authorized, or frankly willing, to
put in writing.`,
      questions: [
        {
          q: "What does the counsellor imply by saying the director's explanation \"technically closes the question without actually answering it\"?",
          choices: [
            "The explanation was detailed and convincing",
            "The explanation sounded official but didn't really explain anything",
            "The director refused to say anything at all",
            "The explanation was written down officially"
          ],
          correct: 1,
          hint: "สังเกตน้ำเสียงของผู้เขียนตอนพูดถึงคำอธิบายของผู้อำนวยการ"
        },
        {
          q: "Why does the counsellor mention the older staff member's story about 1998?",
          choices: [
            "To prove the story is false",
            "To suggest a possible connection to tonight's miscount",
            "To complain about staff gossip",
            "Because it has nothing to do with Patrol 7"
          ],
          correct: 1,
          hint: "สังเกตว่าทำไมผู้เขียนถึงเล่าเรื่องปี 1998 ต่อจากเหตุการณ์คืนนี้"
        },
        {
          q: "What is the counsellor's attitude toward writing down more detail about the connection between the two incidents?",
          choices: [
            "Eager and fully transparent",
            "Reluctant and cautious",
            "Angry and dismissive",
            "Indifferent"
          ],
          correct: 1,
          hint: "สังเกตประโยคสุดท้ายของบันทึก"
        }
      ]
    },
    {
      kind: "match",
      label: "เอกสาร 2 / Document 2",
      title: "Staff Conduct Protocol",
      instructionTh: "อ่านระเบียบปฏิบัติของเจ้าหน้าที่ แล้วหาว่าแต่ละสถานการณ์ทำผิดข้อไหน",
      instructionEn: "Read the staff conduct protocol, then find which rule each situation breaks.",
      rules: [
        "Confirm any unexplained voice before reacting.",
        "Only staff conduct the official night roll call.",
        "Treat Tent Block C as permanently off-limits.",
        "Report discrepancies in headcounts immediately, in writing."
      ],
      situations: [
        {
          text: "A counsellor notices the headcount is off by one but decides not to file a report, assuming it was a simple mistake.",
          correctRule: "Report discrepancies in headcounts immediately, in writing.",
          hint: "เกี่ยวกับการรายงานตัวเลขนับที่ไม่ตรง"
        },
        {
          text: "A patrol leader, hearing an unfamiliar voice join the count, answers back to it directly instead of verifying the source.",
          correctRule: "Confirm any unexplained voice before reacting.",
          hint: "เกี่ยวกับการตอบเสียงที่ไม่คุ้นก่อนตรวจสอบ"
        },
        {
          text: "A group of curious staff members unofficially opens Tent Block C to show visitors \"the famous ghost tent.\"",
          correctRule: "Treat Tent Block C as permanently off-limits.",
          hint: "เกี่ยวกับ Tent Block C"
        }
      ]
    },
    {
      kind: "sequence",
      label: "เอกสาร 3 / Document 3",
      title: "Field Notes — Event Order",
      instructionTh: "อ่านบันทึกอีกครั้ง แล้วเรียงลำดับเหตุการณ์ให้ถูกต้อง",
      instructionEn: "Re-read the field notes, then arrange the events in the correct order.",
      hint: "เริ่มจากการนับหมู่ที่ราบรื่นก่อน แล้วค่อยไล่ตามที่ย่อหน้าเล่าไป",
      article: `(See Document 1 above — Counsellor's Field Notes)

Re-read the notes carefully and put these five events back in
the order they happened during that night and afterward.`,
      events: [
        "The roll call for six patrols goes smoothly.",
        "Patrol 7's count reaches eight instead of seven.",
        "The counsellor raises the issue with the camp director.",
        "An older staff member mentions the 1998 incident.",
        "The counsellor recommends keeping Tent Block C off-limits."
      ]
    }
  ]
};

// ---- Progressive Reading Support: story narrative passages ----
// English is shown by default. Each passage can offer Vocabulary, a Reading
// Hint (guiding question, never the answer) and Thai Support (a short Thai
// summary, not a full translation) — all optional, none of it costs points.
// Thai Support unlocks only after the player tries Vocabulary or Reading
// Hint on that passage (or attempts the screen's Reading Checkpoint).
const STORY_SCREENS = {
  "screen-campfire": {
    nextScreen: "screen-rollcall",
    nextLabel: "NEXT",
    passages: [
      {
        en: "7:00 PM — A Place in the Forest. A big fire makes the place bright. Students sit in groups around the fire. They are ready to play games. Tonight is very cold. White mist comes down from the hills.",
        vocab: [{ word: "makes ... bright", th: "ทำให้สว่างไสว" }, { word: "mist", th: "หมอก" }],
        hint: "สังเกต: เวลา สถานที่ และบรรยากาศของคืนนี้เป็นอย่างไร?",
        thai: "เจ็ดโมงเย็น ไฟกองใหญ่ลุกโชนสว่างกลางลาน นักเรียนนั่งล้อมเป็นกลุ่มเตรียมเล่นเกม คืนนี้หนาวมากและมีหมอกลงจากเนินเขา"
      },
      {
        en: "You are sitting with your friends in Group 7. There are seven students in your group.",
        vocab: [{ word: "group", th: "หมู่/กลุ่ม" }],
        hint: "หมู่ของคุณมีสมาชิกกี่คน? จำตัวเลขนี้ไว้ให้ดี",
        thai: "คุณนั่งอยู่กับเพื่อน ๆ ในหมู่ 7 ซึ่งมีสมาชิกทั้งหมดเจ็ดคน"
      },
      {
        en: "Mr. Wichai, a teacher at the camp, stands near the fire. He has a list of names. \"Okay, Group 7! Count your friends!\" One student starts to count. \"One... two... three... four... five... six... seven...\" Everyone is quiet.",
        vocab: [{ word: "list of names", th: "รายชื่อ" }, { word: "count", th: "นับ" }],
        hint: "ครูวิชัยให้หมู่ 7 ทำอะไร? และนับไปถึงเลขอะไร?",
        thai: "ครูวิชัยถือรายชื่อยืนใกล้กองไฟ สั่งให้หมู่ 7 นับจำนวนเพื่อน เสียงนับดังขึ้นไปจนถึงเจ็ด แล้วทุกคนก็เงียบ"
      },
      {
        en: "Then, someone says from behind the group, \"Eight.\"",
        quote: true,
        vocab: [],
        hint: "หมู่ 7 มีสมาชิกกี่คน? แล้วเสียงที่พูดว่า \"Eight\" มาจากไหน?",
        thai: "มีเสียงพูดคำว่า \"แปด\" ขึ้นมาจากด้านหลังกลุ่ม ทั้งที่หมู่ 7 มีแค่เจ็ดคน"
      },
      {
        en: "You look back, but no one is there. \"Who said that?\" one student asks. No one answers.",
        vocab: [{ word: "no one answers", th: "ไม่มีใครตอบ" }],
        hint: "ทำไมไม่มีใครตอบคำถามที่ว่า \"ใครพูด\"?",
        thai: "คุณหันไปดูแต่ไม่มีใครอยู่ตรงนั้น มีเพื่อนคนหนึ่งถามว่า \"ใครพูด\" แต่ไม่มีใครตอบเลย"
      },
      {
        en: "Mr. Wichai quickly closes his list. He tells everyone to stop and sit down. You see Mr. Wichai looking at the trees.",
        vocab: [{ word: "closes his list", th: "ปิดรายชื่อ" }],
        hint: "ปฏิกิริยาของครูวิชัยบอกอะไรเราได้บ้าง? เขาดูเหมือนรู้อะไรบางอย่างไหม?",
        thai: "ครูวิชัยรีบปิดรายชื่อ สั่งให้ทุกคนหยุดและนั่งลง แล้วคุณเห็นครูวิชัยจ้องมองไปที่ต้นไม้"
      },
      {
        en: "After the campfire, everyone goes back to their tents. The camp is quiet now. Some students get ready for bed. Others are still talking about the sound.",
        vocab: [{ word: "get ready for bed", th: "เตรียมตัวเข้านอน" }],
        hint: "นักเรียนบางคนยังคุยเรื่องอะไรกันอยู่?",
        thai: "หลังกองไฟทุกคนกลับเต็นท์ ค่ายเงียบลง บางคนเตรียมตัวนอน แต่บางคนยังคุยกันเรื่องเสียงที่ได้ยิน"
      },
      {
        en: "Then, one of your friends runs to the tent. \"Hey! Hey! I found something in the school store room!\" \"What is it?\" you ask. \"I'm not sure. I found an old box. It has the name 'Group 7' on it.\" \"Why is it there?\" \"I don't know. There is an old diary inside, too.\" Your friend stops for a moment. Then, he takes a small piece of paper out of his pocket.",
        vocab: [{ word: "store room", th: "ห้องเก็บของ" }, { word: "diary", th: "ไดอารี/บันทึกประจำวัน" }],
        hint: "เพื่อนคุณเจออะไรในห้องเก็บของ? และสิ่งนั้นเกี่ยวข้องกับหมู่ 7 ยังไง?",
        thai: "เพื่อนวิ่งมาบอกว่าเจอกล่องเก่าในห้องเก็บของโรงเรียน มีชื่อ \"หมู่ 7\" เขียนไว้ ข้างในมีไดอารีเก่าด้วย แล้วเพื่อนก็หยิบกระดาษแผ่นเล็ก ๆ ออกมาจากกระเป๋า"
      }
    ],
    checkpoint: {
      q: "Based on the story, what seems strange about the roll call?",
      choices: [
        "Mr. Wichai forgot to bring his list",
        "The count reached eight, but Group 7 only has seven members",
        "The campfire started too late",
        "A teacher was missing"
      ],
      correct: 1,
      hint: "ลองนับจำนวนเพื่อนในหมู่ 7 จากย่อหน้าแรก แล้วเทียบกับตัวเลขที่ได้ยินตอนนับ"
    }
  },
  // Reused for both episodes' "investigate the documents" transition screen —
  // content depends on currentEpisode (set right before goTo in startMissionFor()).
  "screen-rollcall": {
    passages: () => currentEpisode === 2 ? [
      {
        en: "Before anyone finds out what's in that diary, you need to look through the library documents first...",
        vocab: [{ word: "look through", th: "ค้นหา / ตรวจดู" }],
        hint: "ภารกิจต่อไปของคุณคืออะไร?",
        thai: "ก่อนจะรู้ความลับในไดอารี คุณต้องตรวจดูเอกสารในห้องสมุดก่อน"
      }
    ] : [
      {
        en: "Before you find out what's on that paper, you need to investigate the camp's own documents first...",
        vocab: [{ word: "investigate", th: "สืบสวน / ตรวจสอบ" }],
        hint: "ภารกิจต่อไปของคุณคืออะไร?",
        thai: "ก่อนจะรู้ว่ากระดาษนั้นเขียนว่าอะไร คุณต้องสืบจากเอกสารในค่ายก่อน"
      }
    ]
  },
  // Reused for both episodes' "unlocked!" reveal screen — content and the
  // next destination depend on currentEpisode and (for episode 1) currentTier,
  // since EP2 only exists for the A1 tier.
  "screen-unlock": {
    nextScreen: () => {
      if(currentEpisode === 2) return "screen-ep2-outro";
      return "screen-ending";
    },
    nextLabel: "NEXT",
    passages: () => currentEpisode === 2 ? [
      {
        en: "You crack the code hidden in the diary: F — I — R — E. The word burns itself into your mind as you close the old notebook.",
        vocab: [{ word: "crack the code", th: "ไขรหัส" }],
        hint: "โค้ดที่ซ่อนอยู่ในไดอารีคือคำว่าอะไร?",
        thai: "คุณไขรหัสที่ซ่อนอยู่ในไดอารีได้: F — I — R — E คำนี้ฝังอยู่ในใจคุณตอนที่ปิดสมุดเก่าเล่มนั้น"
      }
    ] : [
      {
        en: "You read the camp rules correctly. Uncle Chom hands you a mission notebook... \"Keep it safe. In case you see something strange tonight.\"",
        vocab: [{ word: "hands you", th: "ยื่นให้คุณ" }, { word: "in case", th: "เผื่อว่า" }],
        hint: "ทำไมลุงชมถึงเตือนให้เก็บสมุดไว้ดี ๆ?",
        thai: "คุณอ่านกฎค่ายได้ถูกต้อง ลุงชมเลยยื่นสมุดบันทึกภารกิจให้ พร้อมเตือนให้เก็บไว้ดี ๆ เผื่อเจอเรื่องแปลกคืนนี้"
      }
    ],
    checkpoint: () => currentEpisode === 2 ? {
      q: "What word did you uncover from the hidden code?",
      choices: ["FIRE", "WATER", "NIGHT", "DIARY"],
      correct: 0,
      hint: "ย้อนไปดูตัวอักษรที่แรเงาไว้ในภารกิจที่แล้ว"
    } : {
      q: "Why does Uncle Chom tell you to keep the notebook safe?",
      choices: [
        "Because it is expensive",
        "In case something strange happens tonight",
        "Because he wants it back tomorrow",
        "Because the notebook is a prize"
      ],
      correct: 1,
      hint: "ดูประโยคสุดท้ายที่ลุงชมพูด"
    }
  },
  "screen-library": {
    nextScreen: "screen-rollcall",
    nextLabel: "NEXT",
    passages: [
      {
        en: "The Library, Building 1 — Second Floor. Mook takes the old diary out of the box. \"Look at this,\" she says.",
        vocab: [{ word: "takes ... out of", th: "เอา...ออกมาจาก" }],
        hint: "มุกเอาอะไรออกมาจากกล่อง?",
        thai: "ห้องสมุด ตึก 1 ชั้นสอง มุกเอาไดอารีเก่าออกมาจากกล่อง พร้อมพูดว่า \"ดูนี่สิ\""
      },
      {
        en: "You open the diary. It is old and dirty. Some pages are yellow. On the first page, you see a date: January 24, 1998 … and GROUP 7.",
        vocab: [{ word: "yellow (pages)", th: "หน้ากระดาษเหลือง/เก่า" }],
        hint: "วันที่และข้อความอะไรที่เห็นในหน้าแรกของไดอารี?",
        thai: "คุณเปิดไดอารีเก่าและสกปรก บางหน้าเป็นสีเหลือง หน้าแรกมีวันที่ 24 มกราคม 1998 และคำว่า หมู่ 7"
      },
      {
        en: "There is a list of seven students under the name. But someone crosses out one name. \"Why does someone cross out this name?\" you ask.",
        vocab: [{ word: "crosses out", th: "ขีดฆ่า" }],
        hint: "มีอะไรแปลกเกี่ยวกับรายชื่อนักเรียนเจ็ดคนนี้?",
        thai: "มีรายชื่อนักเรียนเจ็ดคนอยู่ใต้ชื่อนั้น แต่มีคนขีดฆ่าชื่อหนึ่งทิ้งไป คุณถามว่า \"ทำไมมีคนขีดฆ่าชื่อนี้\""
      },
      {
        en: "Phum, one of the camp leaders, looks at the list. \"It's an old story,\" he says. \"Something bad happens in 1998. A teacher makes the leader of Group 7 stand in front of everyone at the campfire because he does something wrong. He is very angry. Later that night, he runs into the forest. No one sees him again.\"",
        vocab: [{ word: "runs into the forest", th: "วิ่งเข้าไปในป่า" }],
        hint: "เกิดอะไรขึ้นกับหัวหน้าหมู่ 7 ในปี 1998?",
        thai: "พุ่ม หนึ่งในหัวหน้าค่าย เล่าว่าเป็นเรื่องเก่า ครูให้หัวหน้าหมู่ 7 ยืนต่อหน้าทุกคนที่กองไฟเพราะทำผิด เขาโกรธมาก และคืนนั้นก็วิ่งเข้าป่าไป ไม่มีใครเห็นเขาอีกเลย"
      },
      {
        en: "\"Is that why the school never makes Group 7 again?\" you ask. Phum nods. \"That's what I hear. After that, the school never uses that group number again.\"",
        vocab: [],
        hint: "ทำไมโรงเรียนไม่เคยตั้งหมู่ 7 อีกเลย?",
        thai: "คุณถามว่า \"นั่นเป็นเหตุผลที่โรงเรียนไม่ตั้งหมู่ 7 อีกเลยใช่ไหม\" พุ่มพยักหน้า \"ได้ยินแบบนั้นมา หลังจากนั้นโรงเรียนก็ไม่ใช้เลขหมู่นั้นอีก\""
      },
      {
        en: "Tae looks around. Then he speaks quietly. \"There's one more thing,\" he says. \"Every year, older students tell the new students one important rule.\"",
        vocab: [{ word: "looks around", th: "มองไปรอบ ๆ" }],
        hint: "แต๊เตรียมจะเล่าอะไรให้ฟัง?",
        thai: "แต๊มองไปรอบ ๆ แล้วพูดเบา ๆ ว่า \"มีอีกเรื่องหนึ่ง ทุกปีรุ่นพี่จะบอกกฎสำคัญข้อหนึ่งให้รุ่นน้องรู้\""
      },
      {
        en: "\"What rule?\" you ask. He speaks in a low voice. \"After midnight, never answer the roll call.\"",
        vocab: [{ word: "roll call", th: "การนับจำนวน/เรียกชื่อ" }],
        hint: "กฎข้อสำคัญที่แต๊เล่าคืออะไร?",
        thai: "คุณถามว่า \"กฎอะไร\" เขาพูดเสียงต่ำว่า \"หลังเที่ยงคืน ห้ามตอบรับเวลานับจำนวนเด็ดขาด\""
      },
      {
        en: "\"Why?\" \"Because if you hear a loud sound from a scout whistle after midnight, someone may call your name. Don't answer. People say that anyone who answers becomes one of his group members.\"",
        vocab: [{ word: "scout whistle", th: "นกหวีดลูกเสือ" }],
        hint: "จะเกิดอะไรขึ้นถ้ามีคนตอบรับเสียงเรียกหลังเที่ยงคืน?",
        thai: "\"ทำไม\" \"เพราะถ้าได้ยินเสียงนกหวีดดังหลังเที่ยงคืน อาจมีคนเรียกชื่อคุณ ห้ามตอบเด็ดขาด เขาว่ากันว่าใครตอบรับจะกลายเป็นสมาชิกหมู่ของเขา\""
      },
      {
        en: "Tweet! A loud sound comes from outside the library. You and your friends stop moving. \"Is that a loud sound?\" Mook asks quietly. You look at your watch. It is still 9:00 PM.",
        quote: true,
        vocab: [{ word: "stop moving", th: "หยุดนิ่ง/ขยับไม่ได้" }],
        hint: "เสียงที่ดังขึ้นมาตอนไหน และตอนนั้นเป็นเวลาอะไร?",
        thai: "ปรื๊ด! เสียงดังมาจากนอกห้องสมุด คุณและเพื่อนหยุดนิ่ง มุกถามเบา ๆ ว่า \"นั่นเสียงดังใช่ไหม\" คุณมองนาฬิกา ยังเป็นเวลา 9 โมงเย็นเท่านั้น"
      },
      {
        en: "You look at the old diary again and start to read...",
        vocab: [],
        hint: "คุณกำลังจะทำอะไรต่อ?",
        thai: "คุณมองไดอารีเก่าอีกครั้งและเริ่มอ่าน..."
      }
    ],
    checkpoint: {
      q: "Based on the story, what rule does Tae warn you about?",
      choices: [
        "Never go to the library after dark",
        "After midnight, never answer the roll call",
        "Always carry a flashlight at night",
        "Never read old diaries"
      ],
      correct: 1,
      hint: "ดูกฎที่แต๊เล่าให้ฟังเรื่องเสียงนกหวีดหลังเที่ยงคืน"
    }
  },
  "screen-ep2-outro": {
    nextScreen: "screen-ending",
    nextLabel: "NEXT",
    passages: [
      {
        en: "\"Fire?\" Tae asks. Mook takes the flashlight and points it at the list again. The name under the black line slowly becomes clear. Tawan.",
        vocab: [{ word: "becomes clear", th: "ค่อย ๆ ชัดเจนขึ้น" }],
        hint: "ชื่อที่ถูกขีดฆ่าไว้คือชื่อใคร?",
        thai: "\"ไฟ?\" แต๊ถาม มุกเอาไฟฉายส่องไปที่รายชื่ออีกครั้ง ชื่อใต้เส้นดำค่อย ๆ ชัดขึ้น ทาวัน"
      },
      {
        en: "\"Tawan...\" she reads aloud. Then, a voice comes from behind the dark bookshelves. \"...Present.\"",
        quote: true,
        vocab: [{ word: "bookshelves", th: "ชั้นหนังสือ" }],
        hint: "มีเสียงอะไรดังขึ้นมาจากไหน หลังจากมุกอ่านชื่อทาวัน?",
        thai: "\"ทาวัน...\" เธออ่านออกเสียง แล้วมีเสียงดังขึ้นจากหลังชั้นหนังสือที่มืด \"...มา\""
      },
      {
        en: "Tae quickly looks at his watch. 11:58 PM. \"Guys...\" he says in a low voice. \"We have to go. Now.\"",
        vocab: [{ word: "we have to go", th: "เราต้องไปแล้ว" }],
        hint: "ตอนนั้นเป็นเวลาเท่าไหร่ และแต๊บอกให้ทำอะไร?",
        thai: "แต๊มองนาฬิกาอย่างเร็ว 23:58 น. เขาพูดเสียงต่ำว่า \"ทุกคน... เราต้องไปแล้ว เดี๋ยวนี้\""
      }
    ]
  }
};

const MISSIONS = { A1: A1_MISSION, A2: A2_MISSION, B1: B1_MISSION, B2: B2_MISSION };

// Level-up: tiers are played in this order. Finishing a tier with
// totalGoldCoins >= its threshold unlocks a "LEVEL UP" button that jumps
// straight into the next tier (skipping the placement test). Thresholds are
// per-level — adjust the numbers below any time.
const TIER_ORDER = ["A1", "A2", "B1", "B2"];
const TIER_LEVEL_UP_THRESHOLD = { A1: 70, A2: 75, B1: 80, B2: 85 };

// ---- EP2 (A1 only, from teacher's source file): The Scratched Name ----
const EP2_A1_MISSION = {
  type: "multi",
  episode: 2,
  code: "FIRE",
  stages: [
    {
      kind: "match",
      label: "เอกสาร 1 / Document 1",
      title: "Character Board",
      instructionTh: "อ่านคำบรรยายแต่ละอัน แล้วเลือกว่าตรงกับตัวละครคนไหน",
      instructionEn: "Read each description, then pick which character it matches.",
      image: "images/ep2-character-board-numbered.png",
      hideRulesList: true,
      listCaption: "CHARACTERS",
      itemWordTh: "ตัวละคร",
      itemWordEn: "character",
      pickInstruction: "เลือกตัวละครที่ตรงกับคำบรรยาย (ดูหมายเลข 1-6 ในภาพ) / Pick the character that matches (see numbers 1-6 in the picture)",
      rules: ["Tawan", "Mr. Wichai", "The Writer", "The Teachers", "The Students"],
      situations: [
        {
          text: "People shouted his name, but nobody could find him.",
          correctRule: "Tawan",
          hint: "เกี่ยวกับคนที่หายไปในไดอารี"
        },
        {
          text: "He looked nervous and stayed close to the old building.",
          correctRule: "Mr. Wichai",
          hint: "เป็นครูที่อยู่ใกล้ตึกเก่าในคืนนั้น"
        },
        {
          text: "He felt frightened and did not understand what was happening.",
          correctRule: "The Writer",
          hint: "คือเจ้าของไดอารีที่เขียนเล่าเหตุการณ์"
        },
        {
          text: "They made sure everyone was together and checked each person.",
          correctRule: "The Teachers",
          hint: "เป็นกลุ่มที่ตรวจเช็กจำนวนนักเรียน"
        },
        {
          text: "They ran away from the fire, and some of them cried.",
          correctRule: "The Students",
          hint: "เป็นกลุ่มคนที่วิ่งหนีไฟในคืนนั้น"
        }
      ]
    },
    {
      kind: "quiz",
      label: "เอกสาร 2 / Document 2",
      title: "The Diary Entry — January 24, 1998",
      instructionTh: "อ่านบันทึกในไดอารี แล้วตอบคำถาม",
      instructionEn: "Read the diary entry, then answer the questions.",
      text: `JANUARY 24, 1998
Something terrible happened tonight.
There was a fire at the school camp. It started near the old building. The night was dark, but the fire made everything bright. Thick smoke filled the air. The air was hot, and I could smell something burning.
Everyone was running. Some students were crying. Others were calling their friends' names. Teachers shouted, "Get out! Move away from the building!" I was scared. I did not know what was happening.
I saw Mr. Wichai near the old building. He looked very worried. He was looking at the building and shouting something, but I could not hear his words.
Then I heard someone call, "Tawan! Tawan!" I looked around, but I could not see him. I asked some students if they had seen him, but no one gave me an answer.
The teachers told everyone to stay together. They checked the students, one by one. But something was wrong. I could still hear people calling Tawan's name.
I don't know what happened to him. I don't know why this happened tonight. I only know that something terrible happened at our camp.
I will never forget this night.`,
      questions: [
        {
          q: "What is the diary mainly about?",
          choices: ["A school trip to a forest.", "A fun night at a school camp.", "A day with teachers and friends.", "A fire and a boy who is not there."],
          correct: 3,
          hint: "ดูเนื้อหาโดยรวมทั้งหมดของไดอารี"
        },
        {
          q: "In the sentence \"He looked very worried. He was looking at the building and shouting something, but I could not hear his words\", who does \"He\" refer to?",
          choices: ["Tawan", "A teacher", "Mr. Wichai", "The writer"],
          correct: 2,
          hint: "ดูประโยคก่อนหน้าว่ากำลังพูดถึงใคร"
        },
        {
          q: "What does the word 'scared' mean in the diary?",
          choices: ["Happy", "Afraid", "Tired", "Angry"],
          correct: 1,
          hint: "ดูบริบทตอนที่ผู้เขียนไม่รู้ว่าเกิดอะไรขึ้น"
        },
        {
          q: "Which sentence best tells the story?",
          choices: ["A fire starts at a camp, but one boy is still not found.", "A teacher sees a fire, and all the students go to sleep.", "A boy gets lost in the forest, and his friends look for him.", "A fire starts at a school camp, and the students go home."],
          correct: 0,
          hint: "เลือกประโยคที่สรุปเนื้อหาทั้งหมดได้ตรงที่สุด"
        },
        {
          q: "Which sentence is NOT in the diary?",
          choices: ["Some students were crying.", "The police came to the camp.", "The teachers checked the students.", "The fire started near the old building."],
          correct: 1,
          hint: "ลองหาว่าข้อไหนไม่ได้ถูกเขียนไว้ในไดอารีเลย"
        }
      ]
    },
    {
      kind: "code",
      label: "เอกสาร 3 / Document 3",
      title: "Crack the Diary Code",
      instructionTh: "เติมคำตอบให้ครบทุกข้อ ช่องสีส้มที่อ่านจากบนลงล่างคือโค้ดลับที่ซ่อนอยู่",
      instructionEn: "Fill in each answer. The highlighted (orange) boxes, read top to bottom, reveal the hidden code.",
      code: "FIRE",
      downClueEn: "Read the orange boxes from top to bottom. What word do they spell?",
      downClueTh: "(อ่านช่องสีส้มจากบนลงล่าง สะกดเป็นคำว่าอะไร)",
      entries: [
        { num: 1, clueEn: "To fail to remember something.", clueTh: "(ลืม)", answer: "FORGET", highlightIndex: 0 },
        { num: 2, clueEn: "A structure with walls and a roof, such as a house or an office tower.", clueTh: "(อาคาร)", answer: "BUILDING", highlightIndex: 2 },
        { num: 3, clueEn: "To be damaged or destroyed by flames.", clueTh: "(ไหม้)", answer: "BURN", highlightIndex: 2 },
        { num: 4, clueEn: "Feeling anxious because you think something bad might happen.", clueTh: "(กังวล)", answer: "WORRIED", highlightIndex: 5 }
      ]
    }
  ]
};

const TIER_INFO = {
  A1: { name: "Cub Scout", desc: "30–60 คำ • มีรูปช่วยอ่าน" },
  A2: { name: "Trail Scout", desc: "80–120 คำ" },
  B1: { name: "Tracker", desc: "150–250 คำ" },
  B2: { name: "Night Ranger", desc: "300–400 คำ" }
};

// ---- CEFR placement test: 8 questions, 2 per level, increasing difficulty ----
const PLACEMENT_QUESTIONS = [
  { level: "A1", q: "Which word means 'a small shelter for camping'?",
    choices: ["Tent", "Lake", "Mountain", "River"], correct: 0 },
  { level: "A1", q: "I ___ a scout.",
    choices: ["am", "is", "are", "be"], correct: 0 },
  { level: "A2", q: "She ___ to the camp every year.",
    choices: ["go", "goes", "going", "gone"], correct: 1 },
  { level: "A2", q: "Tom has a red bag. His bag is on the table. Where is Tom's bag?",
    choices: ["Under the bed", "At school", "On the table", "In his hand"], correct: 2 },
  { level: "B1", q: "If it rains tomorrow, we ___ the hike.",
    choices: ["cancel", "will cancel", "canceled", "canceling"], correct: 1 },
  { level: "B1", q: "The notice says staff 'conduct a routine headcount.' This most likely means staff ___.",
    choices: ["count students regularly", "clean the tents", "cook dinner", "play games"], correct: 0 },
  { level: "B2", q: "The old building, ___ in 1998, is still closed today.",
    choices: ["damage", "damaged", "damaging", "damages"], correct: 1 },
  { level: "B2", q: "\"Staff take it very seriously regardless of how minor it may seem\" implies that the rule ___.",
    choices: ["is not important at all", "might seem small but matters a lot", "was made as a joke", "is only for new staff"], correct: 1 }
];

// ---- Avatars (independent of CEFR tier — purely cosmetic) ----
const AVATARS = [
  { id: "owl", emoji: "🦉", name: "Owl Scout" },
  { id: "fox", emoji: "🦊", name: "Fox Scout" },
  { id: "wolf", emoji: "🐺", name: "Wolf Scout" },
  { id: "bat", emoji: "🦇", name: "Bat Scout" },
  { id: "turtle", emoji: "🐢", name: "Turtle Scout" },
  { id: "eagle", emoji: "🦅", name: "Eagle Scout" }
];

// ---- 3 endings, chosen by gold-coin ratio earned this run ----
const ENDINGS = {
  best: {
    titleTh: "ความจริงถูกเปิดเผย", titleEn: "The Truth Comes Out",
    th: "คุณปะติดปะต่อหลักฐานได้เกือบครบ ไดอารีเก่าเริ่มเผยชื่อที่หายไปจากทะเบียน และเสียง \"แปด\" ในคืนนับจำนวนก็เงียบลง... เป็นครั้งแรกในรอบ 28 ปี",
    en: "You've pieced together almost every clue. The old diary starts revealing a name missing from the records, and the mysterious \"eight\" voice during roll call falls silent — for the first time in 28 years."
  },
  mid: {
    titleTh: "เงื่อนงำที่ยังไม่สมบูรณ์", titleEn: "Loose Threads",
    th: "คุณพบหลักฐานได้หลายชิ้น แต่ยังต่อภาพไม่ครบ เสียงนับที่แปลกปลอมยังคงดังขึ้นบางคืน รอใครสักคนมาไขให้กระจ่าง",
    en: "You've found several clues, but the picture isn't complete yet. The strange extra voice during roll call still echoes some nights, waiting for someone to finish the story."
  },
  low: {
    titleTh: "ความลับยังหลับใหล", titleEn: "The Secret Still Sleeps",
    th: "คุณรอดจากคืนนี้มาได้ แต่ปริศนาของหมู่ 7 ยังไม่คลี่คลาย เสียงที่แปดในคืนนับจำนวนจะกลับมาอีกครั้ง... เมื่อไหร่ก็ไม่มีใครรู้",
    en: "You made it through the night, but Patrol 7's mystery remains unsolved. The eighth voice during roll call will return again... no one knows when."
  }
};

// ================= STATE =================
let currentTier = "A1";
let stageIndex = 0;       // for multi-stage missions
let questionIndex = 0;    // within a quiz/match stage
let placementIndex = 0;
let placementScore = 0;
let selectedAvatar = null;
let missionScore = 0;     // points earned this mission run, 0-100
let totalGoldCoins = 0;   // = rounded missionScore once the mission is complete
let hintUsedMap = {};     // key -> true once a hint has been revealed
let scoreSaved = false;
let lastSavedEntry = null;
let readingSupportUsed = {}; // passageKey -> { vocab:bool, hint:bool } — gates Thai Support
let checkpointPassed = {};   // screenId -> bool
let lastEndingKey = null;    // "best" | "mid" | "low" — set by renderEndingScreen()
let currentEpisode = 1;      // 1 or 2 — picks which content screen-rollcall/screen-unlock show
let episode1Score = 0;       // missionScore captured right before EP1's screen-unlock (A1 tier only)
let currentMission = null;         // the mission object currently being played
let missionCompleteScreen = "screen-unlock"; // where nextStageOrUnlock() sends the player when done

// Resolves a STORY_SCREENS field that may be a plain value OR a function
// (used so screen-rollcall / screen-unlock can show different content for
// EP1 vs EP2 without duplicating their HTML sections).
function resolveField(value){
  return typeof value === "function" ? value() : value;
}

// ================= RESEARCH DATA COLLECTION (opt-in) =================
// Everything in this block only runs if the player ticked "agree" on the
// consent screen (screen-consent). Declining still lets them play the full
// game normally — researchConsent.given just stays false and nothing here
// is ever sent anywhere.
//
// SETUP FOR THE TEACHER: paste your Google Apps Script Web App URL below.
// See RESEARCH_SETUP.md for the step-by-step Google Sheet setup.
const RESEARCH_WEBHOOK_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";

let researchConsent = {
  given: false,
  nickname: "", room: "", age: null, isMinor: false, parentName: ""
};

let researchStats = {
  screenTimeMs: {},        // screenId -> accumulated milliseconds spent there
  vocabClicks: 0,
  hintClicks: 0,           // "Reading Hint" button in story passages (free, no point cost)
  thaiClicks: 0,
  checkpointCorrect: 0,
  checkpointWrong: 0,
  checkpointHintClicks: 0,
  missionCorrect: 0,       // correct submissions across quiz/match/sequence stages
  missionWrong: 0,
  hintsUsedInMission: 0,   // mission hints that cost -10 points
  sessionStartMs: null,
  sentAlready: false
};
let _researchCurrentScreen = null;
let _researchScreenEnterMs = null;

function researchTrackScreenEnter(screenId){
  const now = Date.now();
  if(_researchCurrentScreen && _researchScreenEnterMs){
    const elapsed = now - _researchScreenEnterMs;
    researchStats.screenTimeMs[_researchCurrentScreen] =
      (researchStats.screenTimeMs[_researchCurrentScreen] || 0) + elapsed;
  }
  _researchCurrentScreen = screenId;
  _researchScreenEnterMs = now;
  if(researchStats.sessionStartMs === null) researchStats.sessionStartMs = now;
}

function updateConsentMinorUI(){
  const ageVal = parseInt(document.getElementById("consent-age").value, 10);
  const row = document.getElementById("consent-minor-row");
  if(!row) return;
  row.style.display = (!isNaN(ageVal) && ageVal < 18) ? "block" : "none";
}

function submitConsent(agreed){
  const nickname = document.getElementById("consent-nickname").value.trim();
  const room = document.getElementById("consent-room").value.trim();
  const ageRaw = document.getElementById("consent-age").value;
  const age = ageRaw ? parseInt(ageRaw, 10) : null;
  const errEl = document.getElementById("consent-error");
  errEl.textContent = "";
  const isMinor = age !== null && age < 18;

  if(agreed){
    if(!nickname || !room || age === null){
      errEl.textContent = "กรุณากรอกชื่อเล่น/รหัส, ห้อง, และอายุให้ครบก่อนนะคะ / Please fill in all fields.";
      return;
    }
    if(!document.getElementById("consent-self-ok").checked){
      errEl.textContent = "กรุณาติ๊กยินยอมเข้าร่วมงานวิจัยก่อนค่ะ / Please check the consent box.";
      return;
    }
    const parentName = document.getElementById("consent-parent-name").value.trim();
    if(isMinor && (!document.getElementById("consent-parent-ok").checked || !parentName)){
      errEl.textContent = "เนื่องจากอายุต่ำกว่า 18 ปี กรุณาให้ผู้ปกครองติ๊กยินยอมและกรอกชื่อด้วยค่ะ / As you are under 18, a parent/guardian must also check the box and give their name.";
      return;
    }
    researchConsent = { given: true, nickname, room, age, isMinor, parentName: isMinor ? parentName : "" };
  } else {
    researchConsent = { given: false, nickname, room, age, isMinor, parentName: "" };
  }
  goTo("screen-intro-video");
}

function researchBuildPayload(){
  researchTrackScreenEnter(_researchCurrentScreen); // flush time on the current (ending) screen
  return {
    submittedAt: new Date().toISOString(),
    nickname: researchConsent.nickname,
    room: researchConsent.room,
    age: researchConsent.age,
    isMinor: researchConsent.isMinor,
    parentName: researchConsent.parentName,
    avatar: selectedAvatar,
    cefrTier: currentTier,
    missionScore: Math.round(missionScore),
    goldCoins: totalGoldCoins,
    ending: lastEndingKey,
    totalTimeMs: Object.values(researchStats.screenTimeMs).reduce((a, b) => a + b, 0),
    screenTimeMs: researchStats.screenTimeMs,
    vocabClicks: researchStats.vocabClicks,
    hintClicks: researchStats.hintClicks,
    thaiClicks: researchStats.thaiClicks,
    checkpointCorrect: researchStats.checkpointCorrect,
    checkpointWrong: researchStats.checkpointWrong,
    checkpointHintClicks: researchStats.checkpointHintClicks,
    missionCorrect: researchStats.missionCorrect,
    missionWrong: researchStats.missionWrong,
    hintsUsedInMission: researchStats.hintsUsedInMission
  };
}

function sendResearchDataIfConsented(){
  if(!researchConsent.given || researchStats.sentAlready) return;
  if(!RESEARCH_WEBHOOK_URL || RESEARCH_WEBHOOK_URL.indexOf("PASTE_YOUR") === 0){
    console.warn("Research webhook URL not configured — skipping data submission. See RESEARCH_SETUP.md.");
    return;
  }
  researchStats.sentAlready = true;
  const payload = researchBuildPayload();
  fetch(RESEARCH_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors", // Google Apps Script web apps don't return CORS headers we can read
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  }).catch(() => { /* best-effort — a failed network call should never block gameplay */ });
}

// ================= NAVIGATION =================
// Background music plays only during the intro narration (campfire scene) —
// it stops once the player moves on to the reading mission. The cinematic
// intro video carries its own embedded audio track, so it is excluded too.
const MUSIC_SCREENS = ["screen-campfire", "screen-library"];

function goTo(screenId){
  stopVoice();
  researchTrackScreenEnter(screenId);
  const introVideo = document.getElementById("intro-video");
  if(introVideo && screenId !== "screen-intro-video"){
    introVideo.pause();
  }

  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});

  if(screenId === "screen-intro-video") playIntroVideo();
  if(screenId === "screen-avatar") renderAvatarScreen();
  if(screenId === "screen-campfire"){ currentEpisode = 1; renderStoryScreen(screenId); }
  if(screenId === "screen-rollcall"){
    renderStoryScreen(screenId);
    if(currentEpisode === 2) startMission(EP2_A1_MISSION, "screen-unlock");
    else startMission(MISSIONS[currentTier], "screen-unlock");
  }
  if(screenId === "screen-unlock"){
    const rewardEl = document.getElementById("unlock-reward-item");
    if(rewardEl){
      rewardEl.textContent = currentEpisode === 2 ? "🔑 Code cracked: F-I-R-E" : "📓 Received: Mission Notebook";
    }
    renderStoryScreen(screenId);
  }
  if(screenId === "screen-library"){ currentEpisode = 2; renderStoryScreen(screenId); }
  if(screenId === "screen-ep2-outro") renderStoryScreen(screenId);
  if(screenId === "screen-placement") startPlacementTest();
  if(screenId === "screen-ending"){ renderEndingScreen(); sendResearchDataIfConsented(); saveProgressToSupabase(); }
  if(screenId === "screen-leaderboard") renderLeaderboardScreen();

  if(MUSIC_SCREENS.includes(screenId)) startBgMusic();
  else stopBgMusic();
}

// ================= INTRO CINEMATIC =================
function playIntroVideo(){
  const v = document.getElementById("intro-video");
  if(!v) return;
  v.currentTime = 0;
  v.onended = () => goTo("screen-avatar");
  v.play().catch(() => { /* autoplay with sound blocked — SKIP button still works */ });
}

function skipIntroVideo(){
  const v = document.getElementById("intro-video");
  if(v) v.pause();
  goTo("screen-avatar");
}

// ================= AVATAR SELECT =================
function renderAvatarScreen(){
  const grid = document.getElementById("avatar-grid");
  grid.innerHTML = "";
  AVATARS.forEach(av => {
    const card = document.createElement("button");
    card.className = "avatar-card" + (selectedAvatar && selectedAvatar.id === av.id ? " selected" : "");
    card.innerHTML = `<span class="avatar-emoji">${av.emoji}</span><span class="avatar-name">${escapeHtml(av.name)}</span>`;
    card.onclick = () => {
      selectedAvatar = av;
      document.querySelectorAll(".avatar-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      document.getElementById("avatar-next-btn").disabled = false;
    };
    grid.appendChild(card);
  });
  document.getElementById("avatar-next-btn").disabled = !selectedAvatar;
}

// ================= PROGRESSIVE READING SUPPORT =================
// English story text is shown first. Vocabulary / Reading Hint / Thai
// Support are optional, per-passage, and never cost mission points —
// this is a separate system from the mission quiz/match hint scoring.
function renderStoryScreen(screenId){
  const cfg = STORY_SCREENS[screenId];
  if(!cfg) return;
  renderPassagesInto(`story-passages-${screenId}`, screenId, resolveField(cfg.passages));
  const nextArea = document.getElementById(`next-area-${screenId}`);
  if(nextArea) renderNextOrCheckpoint(screenId, cfg);
}

function renderPassagesInto(containerId, screenId, passages){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = "";
  passages.forEach((p, idx) => {
    const key = `${screenId}_${idx}`;
    readingSupportUsed[key] = readingSupportUsed[key] || { vocab: false, hint: false };
    const hasVocab = p.vocab && p.vocab.length > 0;
    const textClass = p.quote ? "story-quote story-en" : "story-en";

    const block = document.createElement("div");
    block.className = "passage-block";
    block.innerHTML = `
      <p class="${textClass}">${escapeHtml(p.en)}</p>
      <div class="reading-support-buttons">
        ${hasVocab ? `<button class="btn-support btn-vocab" id="vocabbtn-${key}">📖 Vocabulary</button>` : ""}
        <button class="btn-support btn-hintread" id="hintbtnread-${key}">💡 Reading Hint</button>
        <button class="btn-support btn-thai" id="thaibtn-${key}" disabled>🌐 Thai Support</button>
      </div>
      ${hasVocab ? `<div class="support-panel" id="vocabpanel-${key}" style="display:none;"></div>` : ""}
      <div class="support-panel" id="hintpanelread-${key}" style="display:none;"></div>
      <div class="support-panel" id="thaipanel-${key}" style="display:none;"></div>
    `;
    container.appendChild(block);

    const thaiBtn = document.getElementById(`thaibtn-${key}`);

    if(hasVocab){
      const vocabBtn = document.getElementById(`vocabbtn-${key}`);
      vocabBtn.onclick = () => {
        const panel = document.getElementById(`vocabpanel-${key}`);
        const opening = panel.style.display !== "block";
        panel.style.display = opening ? "block" : "none";
        if(opening){
          panel.innerHTML = p.vocab.map(v =>
            `<div class="vocab-item"><b>${escapeHtml(v.word)}</b> — ${escapeHtml(v.th)}</div>`
          ).join("");
          readingSupportUsed[key].vocab = true;
          thaiBtn.disabled = false;
          researchStats.vocabClicks++;
        }
      };
    }

    const hintBtn = document.getElementById(`hintbtnread-${key}`);
    hintBtn.onclick = () => {
      const panel = document.getElementById(`hintpanelread-${key}`);
      const opening = panel.style.display !== "block";
      panel.style.display = opening ? "block" : "none";
      if(opening){
        panel.innerHTML = `<p class="hint-text">${escapeHtml(p.hint)}</p>`;
        readingSupportUsed[key].hint = true;
        thaiBtn.disabled = false;
        researchStats.hintClicks++;
      }
    };

    thaiBtn.onclick = () => {
      if(thaiBtn.disabled) return;
      const panel = document.getElementById(`thaipanel-${key}`);
      const opening = panel.style.display !== "block";
      panel.style.display = opening ? "block" : "none";
      if(opening){
        panel.innerHTML = `<p class="thai-summary">${escapeHtml(p.thai)}</p>`;
        researchStats.thaiClicks++;
      }
      thaiBtn.textContent = opening ? "🌐 Hide Thai" : "🌐 Thai Support";
    };
  });
}

function unlockAllThaiSupport(screenId, passageCount){
  for(let i = 0; i < passageCount; i++){
    const btn = document.getElementById(`thaibtn-${screenId}_${i}`);
    if(btn) btn.disabled = false;
  }
}

function renderNextOrCheckpoint(screenId, cfg){
  const area = document.getElementById(`next-area-${screenId}`);
  if(!area) return;

  const nextScreen = resolveField(cfg.nextScreen);
  const checkpoint = resolveField(cfg.checkpoint);
  const passageCount = resolveField(cfg.passages).length;

  if(!checkpoint){
    area.innerHTML = `<button class="btn-primary" onclick="goTo('${nextScreen}')">${escapeHtml(cfg.nextLabel || "NEXT")}</button>`;
    return;
  }

  checkpointPassed[screenId] = false;
  area.innerHTML = `
    <div class="checkpoint-box">
      <div class="checkpoint-label">📝 Reading Checkpoint</div>
      <p class="mission-question">${escapeHtml(checkpoint.q)}</p>
      <div class="hint-slot" id="checkpoint-hint-${screenId}"></div>
      <div class="mission-choices" id="checkpoint-choices-${screenId}"></div>
      <button class="btn-primary small" id="checkpoint-confirm-${screenId}" disabled>ยืนยันคำตอบ / CONFIRM</button>
      <div class="mission-feedback" id="checkpoint-feedback-${screenId}"></div>
    </div>
  `;
  renderHintUI(`checkpoint-hint-${screenId}`, checkpoint.hint, `cp_${screenId}`);

  const choicesEl = document.getElementById(`checkpoint-choices-${screenId}`);
  const confirmBtn = document.getElementById(`checkpoint-confirm-${screenId}`);
  let solved = false;
  let attempted = false;
  let selectedIdx = null;
  checkpoint.choices.forEach((choiceText, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.onclick = () => {
      if(solved || btn.disabled) return;
      if(!attempted){
        attempted = true;
        unlockAllThaiSupport(screenId, passageCount);
      }
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedIdx = idx;
      confirmBtn.disabled = false;
    };
    choicesEl.appendChild(btn);
  });

  confirmBtn.onclick = () => {
    if(solved || selectedIdx === null) return;
    const chosenBtn = choicesEl.querySelectorAll(".choice-btn")[selectedIdx];
    if(selectedIdx === checkpoint.correct){
      solved = true;
      checkpointPassed[screenId] = true;
      researchStats.checkpointCorrect++;
      chosenBtn.classList.remove("selected");
      chosenBtn.classList.add("correct");
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      confirmBtn.disabled = true;
      document.getElementById(`checkpoint-feedback-${screenId}`).textContent = "Correct!";
      setTimeout(() => goTo(nextScreen), 900);
    } else {
      researchStats.checkpointWrong++;
      chosenBtn.classList.remove("selected");
      chosenBtn.classList.add("wrong");
      chosenBtn.disabled = true;
      selectedIdx = null;
      confirmBtn.disabled = true;
      document.getElementById(`checkpoint-feedback-${screenId}`).textContent = "Not quite — try again.";
    }
  };
}

// ================= BACKGROUND MUSIC =================
function startBgMusic(){
  const music = document.getElementById("bg-music");
  if(!music) return;
  music.volume = 0.4;
  if(music.paused){
    music.play().catch(() => { /* autoplay blocked — ignored, user already clicked a button */ });
  }
}

function stopBgMusic(){
  const music = document.getElementById("bg-music");
  if(!music) return;
  music.pause();
  music.currentTime = 0;
}

// ================= VOICE / SUBTITLE ENGINE =================
// Scenes listed here play a pre-recorded narration file (e.g. from ElevenLabs) instead
// of the browser's built-in Web Speech voice. Everything else falls back to Web Speech.
const SCENE_NARRATION = {
  "screen-campfire": "audio/ep1-narration.mp3",
  "screen-library": "audio/ep2-narration.mp3"
};

let voiceQueue = [];
let voicePlaying = false;
let voiceButtonEl = null;
let originalWordHTML = new Map();

function stopVoice(){
  if("speechSynthesis" in window) window.speechSynthesis.cancel();
  const narrationAudio = document.getElementById("narration-audio");
  if(narrationAudio){
    narrationAudio.pause();
    narrationAudio.currentTime = 0;
    narrationAudio.onended = null;
  }
  voiceQueue = [];
  voicePlaying = false;
  if(voiceButtonEl) voiceButtonEl.classList.remove("playing");
  voiceButtonEl = null;
}

function wrapWords(el){
  if(!originalWordHTML.has(el)) originalWordHTML.set(el, el.textContent);
  const text = originalWordHTML.get(el);
  const parts = text.split(/(\s+)/); // keep whitespace as separators
  el.innerHTML = "";
  let offset = 0;
  parts.forEach(part => {
    if(part.trim() === ""){
      el.appendChild(document.createTextNode(part));
    } else {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = part;
      span.dataset.start = offset;
      el.appendChild(span);
    }
    offset += part.length;
  });
}

function playSceneVoice(screenId){
  const btn = document.querySelector(`#${screenId} .btn-voice`);
  if(voicePlaying && voiceButtonEl === btn){
    stopVoice();
    return;
  }
  stopVoice();
  voiceButtonEl = btn;
  if(btn) btn.classList.add("playing");

  const recordedFile = SCENE_NARRATION[screenId];
  if(recordedFile){
    playRecordedNarration(recordedFile, btn);
    return;
  }

  if(!("speechSynthesis" in window)){
    alert("เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง (Web Speech API)");
    return;
  }

  const screen = document.getElementById(screenId);
  const paragraphs = Array.from(screen.querySelectorAll(".story-en, .story-quote"));
  paragraphs.forEach(p => wrapWords(p));
  voiceQueue = paragraphs.slice();
  voicePlaying = true;
  speakNextParagraph();
}

// Play a real recorded narration file (e.g. ElevenLabs export) instead of Web Speech.
function playRecordedNarration(fileSrc, btn){
  const audio = document.getElementById("narration-audio");
  if(!audio) return;
  audio.src = fileSrc;
  audio.currentTime = 0;
  voicePlaying = true;
  audio.onended = () => {
    voicePlaying = false;
    if(btn) btn.classList.remove("playing");
  };
  audio.play().catch(() => {
    voicePlaying = false;
    if(btn) btn.classList.remove("playing");
    alert("เล่นไฟล์เสียงไม่ได้ ลองกดปุ่มอีกครั้ง");
  });
}

function speakNextParagraph(){
  if(voiceQueue.length === 0){
    voicePlaying = false;
    if(voiceButtonEl) voiceButtonEl.classList.remove("playing");
    return;
  }
  const el = voiceQueue.shift();
  const text = originalWordHTML.get(el) || el.textContent;
  const wordSpans = el.querySelectorAll(".word");

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.95;

  utter.onboundary = (event) => {
    if(event.name !== "word") return;
    wordSpans.forEach(s => s.classList.remove("speaking"));
    // pick the last word span whose start offset is <= the boundary's charIndex
    let target = null;
    for(const span of wordSpans){
      if(Number(span.dataset.start) <= event.charIndex) target = span;
      else break;
    }
    if(target) target.classList.add("speaking");
  };

  utter.onend = () => {
    wordSpans.forEach(s => s.classList.remove("speaking"));
    speakNextParagraph();
  };

  window.speechSynthesis.speak(utter);
}

// Teacher QA shortcut: skip the placement test and jump straight into the
// campfire story (EP1 intro), skipping only the CEFR placement questions.
// Defaults to the A1 tier, which has the fullest demo content.
function skipPlacementToFirstExercise(){
  currentTier = "A1";
  currentEpisode = 1;
  goTo("screen-campfire");
}

function restartGame(){
  stageIndex = 0; questionIndex = 0;
  placementIndex = 0; placementScore = 0;
  selectedAvatar = null;
  missionScore = 0; totalGoldCoins = 0;
  hintUsedMap = {};
  readingSupportUsed = {}; checkpointPassed = {};
  scoreSaved = false; lastSavedEntry = null;
  currentEpisode = 1; episode1Score = 0;
  goTo("screen-title");
}

// Jumps straight into the next CEFR tier's missions, skipping the placement
// test — used by the "LEVEL UP" button on the ending screen.
function levelUpToNextTier(){
  const idx = TIER_ORDER.indexOf(currentTier);
  const next = TIER_ORDER[idx + 1];
  if(!next) return;
  currentTier = next;
  currentEpisode = 1;
  missionScore = 0; totalGoldCoins = 0;
  hintUsedMap = {}; readingSupportUsed = {}; checkpointPassed = {};
  scoreSaved = false; lastSavedEntry = null;
  goTo("screen-rollcall");
}

// ================= PLACEMENT TEST =================
function startPlacementTest(){
  placementIndex = 0;
  placementScore = 0;
  renderPlacementQuestion();
}

function renderPlacementQuestion(){
  const q = PLACEMENT_QUESTIONS[placementIndex];
  document.getElementById("placement-progress").textContent =
    `คำถามที่ ${placementIndex + 1} / ${PLACEMENT_QUESTIONS.length}`;
  document.getElementById("placement-q").textContent = q.q;

  const choicesEl = document.getElementById("placement-choices");
  choicesEl.innerHTML = "";
  let answered = false;
  q.choices.forEach((choiceText, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.onclick = () => {
      if(answered) return;
      answered = true;
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      btn.classList.add(idx === q.correct ? "correct" : "wrong");
      if(idx === q.correct) placementScore++;
      setTimeout(() => {
        if(placementIndex < PLACEMENT_QUESTIONS.length - 1){
          placementIndex++;
          renderPlacementQuestion();
        } else {
          finishPlacementTest();
        }
      }, 500);
    };
    choicesEl.appendChild(btn);
  });
}

function finishPlacementTest(){
  let tier;
  if(placementScore <= 2) tier = "A1";
  else if(placementScore <= 4) tier = "A2";
  else if(placementScore <= 6) tier = "B1";
  else tier = "B2";

  currentTier = tier;
  const info = TIER_INFO[tier];
  document.getElementById("result-name").textContent = info.name;
  document.getElementById("result-level").textContent = tier;
  document.getElementById("result-desc").textContent = info.desc;
  document.getElementById("result-score").textContent =
    `ตอบถูก ${placementScore} จาก ${PLACEMENT_QUESTIONS.length} ข้อ`;

  goTo("screen-placement-result");
}

document.addEventListener("DOMContentLoaded", () => {
  const continueBtn = document.getElementById("result-continue");
  if(continueBtn) continueBtn.onclick = () => goTo("screen-campfire");
});

// ================= SCORING / HINTS =================
// Every mission is worth 100 points total, split evenly across its items
// (a quiz question, a match situation, or one whole sequence stage).
// Using a hint costs 10 points off that item's share. Wrong answers can
// always be retried — there is no game-over, only a smaller score.
function missionTotalWeight(mission){
  return mission.stages.reduce((sum, st) => {
    if(st.kind === "quiz") return sum + st.questions.length;
    if(st.kind === "match") return sum + st.situations.length;
    if(st.kind === "code") return sum + 1; // one combined check, like the sequence stage
    return sum + 1; // sequence stage counts as one item
  }, 0);
}

function hintKey(stage, idx){
  return `${currentTier}_ep${currentEpisode}_${stageIndex}_${stage.kind}_${idx}`;
}

function awardPoints(stage, idx){
  const mission = currentMission;
  const share = 100 / missionTotalWeight(mission);
  const used = !!hintUsedMap[hintKey(stage, idx)];
  let pts = share - (used ? 10 : 0);
  if(pts < 0) pts = 0;
  missionScore += pts;
  researchStats.missionCorrect++;
  updateScoreDisplay();
}

function updateScoreDisplay(){
  const el = document.getElementById("mission-score-val");
  if(el) el.textContent = Math.round(missionScore);
}

function renderHintUI(containerId, hintText, key){
  const container = document.getElementById(containerId);
  if(!container) return;
  if(!hintText){ container.innerHTML = ""; return; }
  const used = !!hintUsedMap[key];
  container.innerHTML = `
    <button class="btn-hint" id="hintbtn-${key}" ${used ? "disabled" : ""}>💡 ขอคำใบ้ (-10 คะแนน)</button>
    <p class="hint-text" id="hinttext-${key}" style="display:${used ? "block" : "none"};">${escapeHtml(hintText)}</p>
  `;
  if(!used){
    document.getElementById(`hintbtn-${key}`).onclick = () => {
      hintUsedMap[key] = true;
      document.getElementById(`hinttext-${key}`).style.display = "block";
      document.getElementById(`hintbtn-${key}`).disabled = true;
      if(key.indexOf("cp_") === 0) researchStats.checkpointHintClicks++;
      else researchStats.hintsUsedInMission++;
    };
  }
}

// ================= MISSION ENTRY =================
// mission: the mission data object to play. completeScreen: which screen
// nextStageOrUnlock() sends the player to once every stage is done.
function startMission(mission, completeScreen){
  currentMission = mission;
  missionCompleteScreen = completeScreen || "screen-unlock";
  stageIndex = 0; questionIndex = 0;
  missionScore = 0; hintUsedMap = {};
  updateScoreDisplay();
  renderStage();
}

// ---------- MULTI-STAGE mission (all tiers / both episodes) ----------
function renderStage(){
  const mission = currentMission;
  const stage = mission.stages[stageIndex];
  document.getElementById("mission-progress").textContent =
    `${stage.label} (${stageIndex + 1}/${mission.stages.length})`;

  if(stage.kind === "quiz") renderQuizStage(stage);
  else if(stage.kind === "match") renderMatchStage(stage);
  else if(stage.kind === "sequence") renderSequenceStage(stage);
  else if(stage.kind === "code") renderCodeStage(stage);
}

// Mission Instructions get a small EN/TH toggle (English shown by default).
// This applies ONLY to the instruction line — story text, dialogue, clues,
// puzzles and answers are never auto-translated.
function stageHeader(stage, stageKey){
  return `
    <div class="mission-label">📋 ${escapeHtml(stage.title)}</div>
    <div class="instruction-row">
      <p class="mission-instruction-en" id="instr-text-${stageKey}">${escapeHtml(stage.instructionEn)}</p>
      <button class="btn-lang-toggle" id="instr-toggle-${stageKey}" data-lang="en">TH</button>
    </div>
  `;
}

function wireInstructionToggle(stage, stageKey){
  const btn = document.getElementById(`instr-toggle-${stageKey}`);
  const textEl = document.getElementById(`instr-text-${stageKey}`);
  if(!btn || !textEl) return;
  btn.onclick = () => {
    const showingEn = btn.dataset.lang === "en";
    if(showingEn){
      textEl.textContent = stage.instructionTh;
      textEl.classList.add("is-thai");
      btn.textContent = "EN";
      btn.dataset.lang = "th";
    } else {
      textEl.textContent = stage.instructionEn;
      textEl.classList.remove("is-thai");
      btn.textContent = "TH";
      btn.dataset.lang = "en";
    }
  };
}

function nextStageOrUnlock(){
  const mission = currentMission;
  if(stageIndex < mission.stages.length - 1){
    stageIndex++;
    questionIndex = 0;
    renderStage();
  } else {
    totalGoldCoins = Math.round(missionScore);
    if(currentEpisode === 1) episode1Score = missionScore;
    const scoreEl = document.getElementById("unlock-score-val");
    const goldEl = document.getElementById("unlock-gold-val");
    if(scoreEl) scoreEl.textContent = totalGoldCoins;
    if(goldEl) goldEl.textContent = totalGoldCoins;
    saveProgressToSupabase();
    goTo(missionCompleteScreen);
  }
}

// --- Quiz stage (schedule table or reading text + MC questions) ---
function renderQuizStage(stage){
  const stageKey = `${currentTier}_${stageIndex}`;
  const body = document.getElementById("mission-body");
  const docBlock = stage.table ? buildTableHtml(stage.table) :
    `<div class="mission-text">${escapeHtml(stage.text)}</div>` +
    (stage.image ? `<img class="doc-image" src="${escapeHtml(stage.image)}" alt="">` : "");
  const caption = stage.table ? stage.table.caption : "READING MISSION";
  body.innerHTML = `
    ${stageHeader(stage, stageKey)}
    <div class="doc-caption">${escapeHtml(caption)}</div>
    ${docBlock}
    <div class="quiz-progress" id="quiz-progress"></div>
    <div class="mission-question" id="quiz-q"></div>
    <div class="hint-slot" id="quiz-hint-slot"></div>
    <div class="mission-choices" id="quiz-choices"></div>
    <button class="btn-primary small" id="quiz-confirm-btn" disabled>ยืนยันคำตอบ / CONFIRM</button>
    <div class="mission-feedback" id="quiz-feedback"></div>
  `;
  wireInstructionToggle(stage, stageKey);
  renderQuizQuestion(stage);
}

function renderQuizQuestion(stage){
  const q = stage.questions[questionIndex];
  const key = hintKey(stage, questionIndex);
  document.getElementById("quiz-progress").textContent =
    `คำถามที่ ${questionIndex + 1} / ${stage.questions.length}`;
  document.getElementById("quiz-q").textContent = q.q;
  document.getElementById("quiz-feedback").textContent = "";
  renderHintUI("quiz-hint-slot", q.hint, key);

  const choicesEl = document.getElementById("quiz-choices");
  const confirmBtn = document.getElementById("quiz-confirm-btn");
  choicesEl.innerHTML = "";
  confirmBtn.disabled = true;
  let selectedIdx = null;
  let solved = false;

  q.choices.forEach((choiceText, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.onclick = () => {
      if(solved || btn.disabled) return;
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedIdx = idx;
      confirmBtn.disabled = false;
    };
    choicesEl.appendChild(btn);
  });

  confirmBtn.onclick = () => {
    if(solved || selectedIdx === null) return;
    const chosenBtn = choicesEl.querySelectorAll(".choice-btn")[selectedIdx];
    if(selectedIdx === q.correct){
      solved = true;
      chosenBtn.classList.remove("selected");
      chosenBtn.classList.add("correct");
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      confirmBtn.disabled = true;
      document.getElementById("quiz-feedback").textContent = "ถูกต้อง! / Correct!";
      awardPoints(stage, questionIndex);
      setTimeout(() => {
        if(questionIndex < stage.questions.length - 1){
          questionIndex++;
          renderQuizQuestion(stage);
        } else {
          nextStageOrUnlock();
        }
      }, 1000);
    } else {
      researchStats.missionWrong++;
      chosenBtn.classList.remove("selected");
      chosenBtn.classList.add("wrong");
      chosenBtn.disabled = true;
      selectedIdx = null;
      confirmBtn.disabled = true;
      document.getElementById("quiz-feedback").textContent = "ยังไม่ถูก ลองข้ออื่นดูนะ / Not quite — try again.";
    }
  };
}

// --- Match stage (rules + situations) ---
// Uses a number-select dropdown instead of drag-and-drop: the rules are shown
// as a numbered list, and the player picks the rule NUMBER that matches each
// situation. Simple, reliable on every device (no pointer/touch tracking).
function renderMatchStage(stage){
  const stageKey = `${currentTier}_${stageIndex}`;
  const body = document.getElementById("mission-body");
  const rulesHtml = stage.rules.map(r => `<li>${escapeHtml(r)}</li>`).join("");
  const imageHtml = stage.image ? `<img class="doc-image" src="${escapeHtml(stage.image)}" alt="">` : "";
  body.innerHTML = `
    ${stageHeader(stage, stageKey)}
    ${imageHtml}
    ${stage.hideRulesList ? "" : `<div class="doc-caption">${escapeHtml(stage.listCaption || "RULES")}</div><ol class="rules-list">${rulesHtml}</ol>`}
    <div class="quiz-progress" id="match-progress"></div>
    <div class="mission-question" id="match-situation"></div>
    <div class="hint-slot" id="match-hint-slot"></div>
    <p class="drag-instruction">📌 ${escapeHtml(stage.pickInstruction || "เลือกข้อที่ตรงกับสถานการณ์ / Pick the one that matches")}</p>
    <select class="match-select" id="match-select"></select>
    <button class="btn-primary small" id="match-check-btn">ตรวจคำตอบ / CHECK</button>
    <div class="mission-feedback" id="match-feedback"></div>
  `;
  wireInstructionToggle(stage, stageKey);
  renderMatchSituation(stage);
}

let matchSolved = false;

function renderMatchSituation(stage){
  matchSolved = false;
  const situation = stage.situations[questionIndex];
  const key = hintKey(stage, questionIndex);
  document.getElementById("match-progress").textContent =
    `สถานการณ์ที่ ${questionIndex + 1} / ${stage.situations.length}`;
  document.getElementById("match-situation").textContent = situation.text;
  document.getElementById("match-feedback").textContent = "";
  renderHintUI("match-hint-slot", situation.hint, key);

  const select = document.getElementById("match-select");
  const itemWordTh = stage.itemWordTh || "กฎ";
  const itemWordEn = stage.itemWordEn || "Rule";
  select.innerHTML = `<option value="">— เลือก${itemWordTh} / choose a ${itemWordEn.toLowerCase()} —</option>` +
    stage.rules.map((r, i) => `<option value="${i}">${escapeHtml(r)}</option>`).join("");
  select.value = "";
  select.disabled = false;

  const checkBtn = document.getElementById("match-check-btn");
  checkBtn.disabled = false;
  checkBtn.onclick = () => {
    if(matchSolved) return;
    const idx = parseInt(select.value, 10);
    if(isNaN(idx)){
      document.getElementById("match-feedback").textContent = `กรุณาเลือก${itemWordTh}ก่อนนะ / Please make a choice first.`;
      return;
    }
    if(stage.rules[idx] === situation.correctRule){
      matchSolved = true;
      select.disabled = true;
      checkBtn.disabled = true;
      document.getElementById("match-feedback").textContent = "ถูกต้อง! / Correct!";
      awardPoints(stage, questionIndex);
      setTimeout(() => {
        if(questionIndex < stage.situations.length - 1){
          questionIndex++;
          renderMatchSituation(stage);
        } else {
          nextStageOrUnlock();
        }
      }, 1000);
    } else {
      researchStats.missionWrong++;
      document.getElementById("match-feedback").textContent = "ยังไม่ถูก ลองเลือกหมายเลขอื่นดูนะ / Not quite — try another number.";
    }
  };
}

// --- Sequence stage (newspaper / notes + event ordering) ---
// Each event gets a number-select dropdown (1 → N) instead of drag-and-drop:
// the player assigns a position number to every event, then checks the whole
// set at once. Simple, reliable on every device.
function renderSequenceStage(stage){
  const stageKey = `${currentTier}_${stageIndex}`;
  const key = hintKey(stage, 0);
  const body = document.getElementById("mission-body");
  const shuffled = stage.events.map((e, i) => i).sort(() => Math.random() - 0.5);

  body.innerHTML = `
    ${stageHeader(stage, stageKey)}
    <div class="doc-caption">${escapeHtml(stage.title)}</div>
    ${stage.image ? `<img class="doc-image" src="${escapeHtml(stage.image)}" alt="">` : ""}
    <div class="article-text">${escapeHtml(stage.article)}</div>
    <p class="mission-question">📌 ใส่หมายเลขลำดับ (1 → ${stage.events.length}) ให้แต่ละเหตุการณ์ตามที่เกิดขึ้นจริง</p>
    <div class="hint-slot" id="seq-hint-slot"></div>
    <div class="sequence-numbered" id="seq-numbered"></div>
    <button class="btn-primary small" id="seq-check-btn">ตรวจคำตอบ / CHECK</button>
    <div class="mission-feedback" id="seq-feedback"></div>
  `;
  wireInstructionToggle(stage, stageKey);
  renderHintUI("seq-hint-slot", stage.hint, key);

  const container = document.getElementById("seq-numbered");
  container.innerHTML = "";
  shuffled.forEach(idx => {
    const row = document.createElement("div");
    row.className = "seq-num-row";
    const options = stage.events.map((e, n) => `<option value="${n + 1}">${n + 1}</option>`).join("");
    row.innerHTML = `
      <select class="seq-num-select" data-idx="${idx}">
        <option value="">—</option>
        ${options}
      </select>
      <span class="seq-num-text">${escapeHtml(stage.events[idx])}</span>
    `;
    container.appendChild(row);
  });

  document.getElementById("seq-check-btn").onclick = () => checkSequenceNumbers(stage);
}

function checkSequenceNumbers(stage){
  const selects = Array.from(document.querySelectorAll(".seq-num-select"));
  const fb = document.getElementById("seq-feedback");
  const values = selects.map(s => s.value);

  if(values.some(v => v === "")){
    fb.textContent = "กรุณาใส่หมายเลขให้ครบทุกข้อก่อนนะ / Please fill in a number for every event.";
    return;
  }
  const nums = values.map(Number);
  if(new Set(nums).size !== nums.length){
    fb.textContent = "แต่ละหมายเลขใช้ได้แค่ครั้งเดียว ห้ามซ้ำกันนะ / Each number can only be used once.";
    return;
  }

  const allCorrect = selects.every(s => {
    const eventIdx = parseInt(s.dataset.idx, 10);
    return parseInt(s.value, 10) - 1 === eventIdx;
  });

  if(allCorrect){
    fb.textContent = "เรียงถูกต้องทั้งหมด! / Correct order!";
    document.getElementById("seq-check-btn").disabled = true;
    selects.forEach(s => s.disabled = true);
    awardPoints(stage, 0);
    setTimeout(() => nextStageOrUnlock(), 1200);
  } else {
    researchStats.missionWrong++;
    fb.textContent = "ลำดับยังไม่ถูก ลองแก้หมายเลขดูใหม่นะ (ลองใหม่ได้ไม่จำกัด)";
  }
}

// --- Code stage: a real crossword-style puzzle (matches the teacher's
// "Crack the Diary Code" worksheet). Each entry is a word the player types
// letter-by-letter into boxes; one column (entry.highlightIndex) lines up
// across every row and, read top to bottom, spells stage.code.
const CODE_CELL_PX = 38; // .code-cell width (34px) + .code-row gap (4px), so the
                          // highlighted column lines up across every row

function renderCodeStage(stage){
  const stageKey = `${currentTier}_ep${currentEpisode}_${stageIndex}`;
  const body = document.getElementById("mission-body");

  const rowsHtml = stage.entries.map((entry, r) => {
    const offset = entry.highlightIndex * CODE_CELL_PX;
    const cells = entry.answer.split("").map((_, c) => {
      const hl = c === entry.highlightIndex ? " code-cell-hl" : "";
      return `<input type="text" maxlength="1" class="code-cell${hl}" data-row="${r}" data-col="${c}" autocomplete="off" autocapitalize="characters">`;
    }).join("");
    return `
      <div class="code-clue-line">
        <strong>${entry.num}.</strong> ${escapeHtml(entry.clueEn)} <span class="code-clue-th">${escapeHtml(entry.clueTh)}</span>
      </div>
      <div class="code-row" style="margin-left:${offset}px">${cells}</div>
    `;
  }).join("");

  body.innerHTML = `
    ${stageHeader(stage, stageKey)}
    <div class="doc-caption">${escapeHtml(stage.title)}</div>
    <div class="code-grid" id="code-grid">${rowsHtml}</div>
    <div class="code-clue-line code-down-clue">
      <strong>${stage.entries.length + 1}↓.</strong> ${escapeHtml(stage.downClueEn)} <span class="code-clue-th">${escapeHtml(stage.downClueTh)}</span>
    </div>
    <button class="btn-primary small" id="code-check-btn">ตรวจคำตอบ / CHECK</button>
    <div class="mission-feedback" id="code-feedback"></div>
  `;
  wireInstructionToggle(stage, stageKey);
  wireCodeGridInputs(stage);
  document.getElementById("code-check-btn").onclick = () => checkCodeGrid(stage);
}

function wireCodeGridInputs(stage){
  const cells = Array.from(document.querySelectorAll("#code-grid .code-cell"));
  cells.forEach((input, flatIdx) => {
    input.addEventListener("input", () => {
      input.value = input.value.toUpperCase().replace(/[^A-Z]/g, "");
      if(input.value && flatIdx < cells.length - 1){
        const row = input.dataset.row;
        // move to the next cell in the SAME row, if there is one
        const next = cells.find((c, i) => i > flatIdx && c.dataset.row === row);
        if(next) next.focus();
      }
    });
    input.addEventListener("keydown", (e) => {
      if(e.key === "Backspace" && !input.value){
        const row = input.dataset.row;
        const idx = cells.indexOf(input);
        for(let i = idx - 1; i >= 0; i--){
          if(cells[i].dataset.row === row){ cells[i].focus(); break; }
        }
      }
    });
  });
}

function checkCodeGrid(stage){
  const fb = document.getElementById("code-feedback");
  let allCorrect = true;

  stage.entries.forEach((entry, r) => {
    const rowCells = Array.from(document.querySelectorAll(`#code-grid .code-cell[data-row="${r}"]`));
    const typed = rowCells.map(c => c.value).join("");
    const rowCorrect = typed === entry.answer;
    rowCells.forEach(c => c.classList.toggle("wrong", typed.length === entry.answer.length && !rowCorrect));
    if(!rowCorrect) allCorrect = false;
  });

  if(!allCorrect){
    researchStats.missionWrong++;
    fb.textContent = "ยังไม่ถูกทุกข้อ ลองตรวจดูอีกครั้งนะ / Not all correct yet — check your spelling and try again.";
    return;
  }

  document.querySelectorAll("#code-grid .code-cell").forEach(c => { c.disabled = true; c.classList.remove("wrong"); });
  document.getElementById("code-check-btn").disabled = true;
  fb.innerHTML = `🔓 โค้ดที่ไขได้คือ: <strong>${escapeHtml(stage.code)}</strong>`;
  awardPoints(stage, 0);
  setTimeout(() => nextStageOrUnlock(), 1500);
}

// ================= ENDING =================
// Lightweight CSS-driven fireworks for the "course complete" (passed B2) ending.
function launchFireworks(){
  const layer = document.getElementById("fireworks-layer");
  if(!layer) return;
  layer.innerHTML = "";
  const colors = ["#e8c267", "#ff6b6b", "#4ecdc4", "#ffe66d", "#a29bfe", "#fd79a8"];
  for(let burst = 0; burst < 6; burst++){
    setTimeout(() => {
      const cx = 15 + Math.random() * 70;
      const cy = 15 + Math.random() * 50;
      for(let i = 0; i < 24; i++){
        const p = document.createElement("div");
        p.className = "firework-particle";
        const angle = (Math.PI * 2 * i) / 24;
        const dist = 60 + Math.random() * 60;
        p.style.left = cx + "%";
        p.style.top = cy + "%";
        p.style.setProperty("--dx", Math.cos(angle) * dist + "px");
        p.style.setProperty("--dy", Math.sin(angle) * dist + "px");
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        layer.appendChild(p);
        setTimeout(() => p.remove(), 1200);
      }
    }, burst * 350);
  }
}

function renderEndingScreen(){
  // EP2 (A1 tier) combines both episodes' scores; other tiers only ever play EP1.
  totalGoldCoins = currentEpisode === 2
    ? Math.round((episode1Score + missionScore) / 2)
    : Math.round(missionScore);
  let ending;
  if(totalGoldCoins >= 80){ ending = ENDINGS.best; lastEndingKey = "best"; }
  else if(totalGoldCoins >= 50){ ending = ENDINGS.mid; lastEndingKey = "mid"; }
  else { ending = ENDINGS.low; lastEndingKey = "low"; }

  document.getElementById("ending-title").textContent = `${ending.titleEn} / ${ending.titleTh}`;
  document.getElementById("ending-gold").textContent = totalGoldCoins;

  const headingEl = document.getElementById("ending-heading");
  const teaserEl = document.getElementById("ending-teaser");
  const continueBtn = document.getElementById("ending-continue-ep2-btn");
  const canContinueToEp2 = currentEpisode === 1 && currentTier === "A1";
  if(currentEpisode === 2){
    if(headingEl) headingEl.innerHTML = `จบ Episode 2<br><span class="en">End of Episode 2</span>`;
    if(teaserEl) teaserEl.textContent = "Episode 3 — เร็ว ๆ นี้ / Coming soon";
  } else {
    if(headingEl) headingEl.innerHTML = `จบ Episode 1<br><span class="en">End of Episode 1</span>`;
    if(teaserEl){
      teaserEl.textContent = canContinueToEp2
        ? "ตอนต่อไป: EP.2 The Scratched Name — กดปุ่มด้านล่างเพื่อเล่นต่อได้เลย"
        : "Episode 2: The Scratched Name — เร็ว ๆ นี้ / Coming soon";
    }
  }
  if(continueBtn) continueBtn.style.display = canContinueToEp2 ? "inline-block" : "none";

  // Level up / course complete — based on this tier's score vs its threshold.
  const tierIdx = TIER_ORDER.indexOf(currentTier);
  const hasNextTier = tierIdx > -1 && tierIdx < TIER_ORDER.length - 1;
  const passedThreshold = totalGoldCoins >= (TIER_LEVEL_UP_THRESHOLD[currentTier] ?? 999);
  const canLevelUp = hasNextTier && passedThreshold;
  const isCourseComplete = !hasNextTier && passedThreshold;

  const levelUpBtn = document.getElementById("ending-levelup-btn");
  const levelUpLabel = document.getElementById("levelup-next-tier");
  if(levelUpBtn){
    levelUpBtn.style.display = canLevelUp ? "inline-block" : "none";
    if(canLevelUp && levelUpLabel) levelUpLabel.textContent = TIER_ORDER[tierIdx + 1];
  }

  const courseBanner = document.getElementById("course-complete-banner");
  if(courseBanner){
    courseBanner.style.display = isCourseComplete ? "block" : "none";
    if(isCourseComplete){
      if(headingEl) headingEl.innerHTML = `🎉 จบคอร์ส<br><span class="en">COURSE COMPLETE</span> 🎉`;
      if(teaserEl) teaserEl.textContent = "ยินดีด้วย! คุณผ่านทุกระดับของเกมนี้แล้ว / Congratulations — you've completed every level!";
      launchFireworks();
      const cheer = document.getElementById("cheer-audio");
      if(cheer){ cheer.currentTime = 0; cheer.play().catch(() => {}); }
    }
  }

  renderPassagesInto("story-passages-screen-ending", "screen-ending", [
    {
      en: ending.en,
      vocab: [],
      hint: currentEpisode === 2 ? "เรื่องราวจะไปต่อยังไงใน Episode 3?" : "เรื่องราวจะไปต่อยังไงใน Episode 2?",
      thai: ending.th
    }
  ]);

  scoreSaved = false;
  const box = document.getElementById("leaderboard-save-box");
  box.style.display = "flex";
  box.innerHTML = `
    <input type="text" id="nickname-input" maxlength="16" placeholder="ตั้งชื่อเล่นผู้เล่น (ไม่ต้องใช้ชื่อจริง)">
    <button class="btn-primary small" onclick="saveToLeaderboard()">บันทึกคะแนน / SAVE SCORE</button>
  `;
}

// ================= LEADERBOARD (localStorage — nickname/avatar only) =================
function saveToLeaderboard(){
  if(scoreSaved) return;
  const nicknameInput = document.getElementById("nickname-input");
  let nickname = (nicknameInput ? nicknameInput.value : "").trim();
  if(!nickname) nickname = "Scout" + Math.floor(Math.random() * 900 + 100);

  const entry = {
    nickname: nickname.slice(0, 16),
    avatar: selectedAvatar ? selectedAvatar.emoji : "🏕️",
    score: totalGoldCoins,
    tier: currentTier,
    date: Date.now()
  };

  let board = [];
  try { board = JSON.parse(localStorage.getItem("scoutLeaderboard") || "[]"); } catch(e) { board = []; }
  board.push(entry);
  board.sort((a,b) => b.score - a.score);
  board = board.slice(0, 50);
  try { localStorage.setItem("scoutLeaderboard", JSON.stringify(board)); } catch(e) { /* storage unavailable — ignore */ }

  scoreSaved = true;
  lastSavedEntry = entry;
  document.getElementById("leaderboard-save-box").innerHTML = `<p class="saved-note">✅ บันทึกคะแนนแล้ว</p>`;
}

function renderLeaderboardScreen(){
  let board = [];
  try { board = JSON.parse(localStorage.getItem("scoutLeaderboard") || "[]"); } catch(e) { board = []; }
  board.sort((a,b) => b.score - a.score);

  const listEl = document.getElementById("leaderboard-list");
  if(board.length === 0){
    listEl.innerHTML = `<p class="empty-note">ยังไม่มีคะแนนบันทึกไว้ — เล่นให้จบแล้วบันทึกคะแนนดูสิ!</p>`;
    return;
  }

  const top10 = board.slice(0, 10);
  let html = top10.map((e, i) => `
    <div class="leaderboard-row${lastSavedEntry && e.date === lastSavedEntry.date ? " me" : ""}">
      <span class="lb-rank">#${i + 1}</span>
      <span class="lb-avatar">${e.avatar}</span>
      <span class="lb-name">${escapeHtml(e.nickname)}</span>
      <span class="lb-score">${e.score} 💰</span>
    </div>`).join("");

  if(lastSavedEntry){
    const myRank = board.findIndex(e => e.date === lastSavedEntry.date) + 1;
    if(myRank > 10){
      html += `
      <div class="leaderboard-row me lb-own-rank">
        <span class="lb-rank">#${myRank}</span>
        <span class="lb-avatar">${lastSavedEntry.avatar}</span>
        <span class="lb-name">${escapeHtml(lastSavedEntry.nickname)} (คุณ)</span>
        <span class="lb-score">${lastSavedEntry.score} 💰</span>
      </div>`;
    }
  }
  listEl.innerHTML = html;
}

// ================= HELPERS =================
function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function buildTableHtml(table){
  const head = table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("");
  const rows = table.rows.map(r =>
    `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`
  ).join("");
  return `<div class="table-wrap"><table class="schedule-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

// ================= OPTIONAL LOGIN + PROGRESS SYNC (Supabase) =================
// Login is entirely optional — logged-out players play normally with no
// interruption. Logging in (magic-link email, no password) lets progress
// sync to Supabase so the player can resume on another device/session.
const SUPABASE_URL = "https://yodjtxintftakmulupfj.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvZGp0eGludGZ0YWttdWx1cGZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwNjU1MDYsImV4cCI6MjExMDY0MTUwNn0.3E5Lp7jzhhclHUPC6tNv4P_R-xhlGsodU9B0qyB2Izo";

let sb = null;          // Supabase client (null until the library + keys are ready)
let currentUser = null; // logged-in Supabase user, or null when logged out

function initSupabaseAuth(){
  if(typeof supabase === "undefined"){
    console.warn("Supabase library did not load — login/save will be unavailable.");
    return;
  }
  sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  sb.auth.getSession().then(({ data }) => {
    if(data && data.session) onLoggedIn(data.session.user);
  });
  sb.auth.onAuthStateChange((_event, session) => {
    if(session && session.user) onLoggedIn(session.user);
    else onLoggedOut();
  });
}

function onLoggedIn(user){
  currentUser = user;
  const loggedOutBox = document.getElementById("auth-bar-logged-out");
  const loggedInBox = document.getElementById("auth-bar-logged-in");
  if(loggedOutBox) loggedOutBox.style.display = "none";
  if(loggedInBox) loggedInBox.style.display = "flex";
  const emailEl = document.getElementById("auth-user-email");
  if(emailEl) emailEl.textContent = user.email || "";
  loadProgressFromSupabase();
}

function onLoggedOut(){
  currentUser = null;
  const loggedOutBox = document.getElementById("auth-bar-logged-out");
  const loggedInBox = document.getElementById("auth-bar-logged-in");
  if(loggedOutBox) loggedOutBox.style.display = "block";
  if(loggedInBox) loggedInBox.style.display = "none";
}

function toggleLoginForm(){
  const form = document.getElementById("auth-login-form");
  if(!form) return;
  form.style.display = form.style.display === "none" ? "flex" : "none";
}

function sendMagicLink(){
  if(!sb) return;
  const emailInput = document.getElementById("auth-email-input");
  const statusEl = document.getElementById("auth-login-status");
  const email = emailInput ? emailInput.value.trim() : "";
  if(!email){ if(statusEl) statusEl.textContent = "กรอกอีเมลก่อนนะคะ"; return; }
  if(statusEl) statusEl.textContent = "กำลังส่งลิงก์...";
  sb.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.href } })
    .then(({ error }) => {
      if(statusEl) statusEl.textContent = error
        ? "ส่งไม่สำเร็จ ลองใหม่อีกครั้ง"
        : "ส่งลิงก์แล้ว เช็กอีเมลของคุณ (อาจอยู่ใน Junk/Spam)";
    });
}

function logoutUser(){
  if(!sb) return;
  sb.auth.signOut();
}

// Called at natural checkpoints (finishing a mission, an episode, or a tier)
// — not on every click, so it stays light.
function saveProgressToSupabase(){
  if(!sb || !currentUser) return;
  sb.from("game_progress").upsert({
    user_id: currentUser.id,
    tier: currentTier,
    episode: currentEpisode,
    stage_index: stageIndex,
    mission_score: Math.round(missionScore || 0),
    gold_coins_total: Math.round(totalGoldCoins || 0),
    updated_at: new Date().toISOString()
  }).then(({ error }) => { if(error) console.warn("saveProgressToSupabase failed:", error); });
}

// Called right after login — offers to resume from the last saved tier/episode.
function loadProgressFromSupabase(){
  if(!sb || !currentUser) return;
  sb.from("game_progress").select("*").eq("user_id", currentUser.id).maybeSingle()
    .then(({ data, error }) => {
      if(error || !data) return;
      const resume = confirm(
        `พบความคืบหน้าเดิมของคุณ: ระดับ ${data.tier} (คะแนนล่าสุด ${data.mission_score}/100)\n\n` +
        `กด OK เพื่อเล่นต่อจากระดับนี้ หรือ Cancel เพื่อเริ่มเล่นใหม่`
      );
      if(resume){
        currentTier = data.tier || "A1";
        currentEpisode = data.episode || 1;
        goTo("screen-rollcall");
      }
    });
}

document.addEventListener("DOMContentLoaded", initSupabaseAuth);
