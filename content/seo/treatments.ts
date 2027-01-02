export type TreatmentFaq = { q: string; a: string; confirmed: boolean };
export type TreatmentCitation = { name: string; url: string };
export type TreatmentGuideSection = { heading: string; paragraphs: string[] };
export type TreatmentEntry = {
  slug: string;
  path: string;
  aboutType: "MedicalCondition" | "MedicalProcedure" | "DiagnosticProcedure";
  aboutName: string;
  alternateNames: string[];
  summary: string;
  treatmentOptions: string[];
  reviewLabel: string;
  citations: TreatmentCitation[];
  faqs: TreatmentFaq[];
  guide: TreatmentGuideSection[];
};

export const treatments: TreatmentEntry[] = [
  {
    slug: "piles",
    path: "/piles",
    aboutType: "MedicalCondition",
    aboutName: "Piles (haemorrhoids)",
    summary: "Swollen cushions of blood vessels inside the back passage. They can bleed, itch or slip out. Most get better with simple changes. Some need a short procedure. This page explains how to tell, and what each option means.",
    reviewLabel: "December 2026",
    alternateNames: ["haemorrhoids", "bawaseer", "mulvyadh"],
    treatmentOptions: ["Diet and habits", "Medicines", "Clinic procedures", "Laser haemorrhoidoplasty", "Stapler or open surgery"],
    citations: [
      { name: "NICE, grades and treatments", url: "https://www.nice.org.uk/guidance/IPG525/chapter/2-Indications-and-current-treatments" },
      { name: "NHS, bleeding from the bottom", url: "https://www.nhs.uk/symptoms/bleeding-from-the-bottom-rectal-bleeding/" },
      { name: "Laser vs open surgery review", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9388431" },
    ],
    faqs: [
      { q: "Is laser treatment for piles painful?", a: "It is done under spinal or general anaesthesia, so you feel nothing during the procedure. Afterwards most people have some soreness for a few days. Tablets and warm sitz baths help. Studies show less pain than with traditional open surgery.", confirmed: true },
      { q: "When can I go back to work?", a: "Many people return to desk work within a few days to a week. Jobs with heavy lifting need longer. Dr. Chowdhry will advise based on your work and how you heal.", confirmed: false },
      { q: "Can piles come back after treatment?", a: "Yes, they can. Treatment deals with the existing piles, but constipation and straining can create new ones. Fibre, water and short toilet visits make a real difference.", confirmed: true },
      { q: "Do I need a colonoscopy?", a: "Not always. He may suggest a camera test first if you are older, have a family history of bowel cancer, or have other changes along with the bleeding. This checks for other causes before treating piles.", confirmed: true },
      { q: "I am pregnant and have piles. What can I do?", a: "Piles are common in pregnancy. They are usually treated with diet, fluids and safe creams, and they often settle after delivery. Procedures usually wait until after the baby is born.", confirmed: true },
      { q: "Will the examination be embarrassing?", a: "It is short and done in private, with a chaperone available on request. You can ask for a female staff member to be present.", confirmed: true },
    ],
    guide: [
      {
        heading: "Why piles happen",
        paragraphs: [
          "Everyone has anal cushions. They are soft pads of blood vessels that help keep the back passage closed. Piles develop when these cushions swell and slide down. Straining on the toilet, sitting for a long time, a low fibre diet, pregnancy and heavy lifting all raise the pressure in this area. Over the years, the tissue that holds the cushions in place can stretch.",
          "In Mumbai, long commutes, irregular meals and not drinking enough water in the hot months often play a part. Piles are common in both men and women and are not a sign of poor hygiene.",
        ],
      },
      {
        heading: "When to see a doctor",
        paragraphs: [
          "Bright red blood on the paper is the most common sign of piles, but other conditions can bleed too. See a doctor if bleeding keeps coming back, or if the blood is dark or mixed in the stool. Also see a doctor if you are over 40 and notice a change in your bowel habit. Feeling tired and breathless can be a sign of low blood count, so get that checked too.",
          "Go to an emergency department straight away for heavy bleeding, or for a painful lump that suddenly turns hard and purple.",
        ],
      },
      {
        heading: "Internal and external piles",
        paragraphs: [
          "Internal piles start above the dentate line, where there are few pain nerves. They usually bleed without pain and may slip out on straining. External piles form under the skin at the opening and can be felt as a soft lump. If a clot forms inside one, it becomes a hard, very painful swelling. It usually settles over one to two weeks. Sometimes a small procedure is needed to release the clot.",
        ],
      },
      {
        heading: "Matching treatment to the grade",
        paragraphs: [
          "Grade one and two piles often settle with more fibre and water, avoiding straining, and medicines that ease swelling. If bleeding continues, rubber band ligation in the clinic can shrink them. Larger or bulky piles may be treated with laser haemorrhoidoplasty, stapler surgery, or a traditional haemorrhoidectomy. Each option has a different recovery time and a different chance of the piles coming back. Your surgeon will explain this for your grade.",
        ],
      },
      {
        heading: "How the diagnosis is made",
        paragraphs: [
          "The surgeon asks about your symptoms and bowel habits, then gently examines the area. A short look with a small instrument called a proctoscope shows the cushions and their grade. It takes a few minutes and is uncomfortable rather than painful. Your surgeon may advise a colonoscopy if your age or symptoms mean the rest of the bowel should be checked.",
        ],
      },
    ],
  },
  {
    slug: "fissure",
    path: "/fissure",
    aboutType: "MedicalCondition",
    aboutName: "Anal fissure",
    summary: "A split in the thin skin at the opening of the back passage. It makes passing stool sharply painful, sometimes for hours. Most heal with simple care. Old ones may need a small procedure.",
    reviewLabel: "December 2026",
    alternateNames: ["fissure-in-ano", "cut", "Parikartika"],
    treatmentOptions: ["Soft stools", "Sitz baths and numbing gel", "Prescription ointment", "Botox injection", "Sphincterotomy or laser"],
    citations: [
      { name: "NICE, chronic anal fissure", url: "https://www.nice.org.uk/advice/esuom3/ifp/chapter/what-is-a-chronic-anal-fissure" },
      { name: "NHS, bleeding from the bottom", url: "https://www.nhs.uk/symptoms/bleeding-from-the-bottom-rectal-bleeding/" },
    ],
    faqs: [
      { q: "Will my fissure heal on its own?", a: "Many new fissures heal in a few weeks once stools are soft. If yours has lasted longer than six weeks, it is less likely to heal without treatment.", confirmed: true },
      { q: "Is the ointment safe?", a: "Prescription ointments are widely used. Headaches are a common side effect, especially at first. Dr. Chowdhry will explain how to use it.", confirmed: true },
      { q: "Does fissure surgery affect bowel control?", a: "The procedure is planned to protect control, and serious problems are uncommon. He will explain your individual risk before you decide.", confirmed: true },
      { q: "When can I go back to work?", a: "Often within a week for desk jobs.", confirmed: false },
      { q: "Can a fissure come back?", a: "Yes, if constipation returns. Soft stools are the most useful protection.", confirmed: true },
    ],
    guide: [
      {
        heading: "Why a fissure forms",
        paragraphs: [
          "A fissure is a small split in the thin skin that lines the anal opening. It usually starts when a hard or large stool stretches the opening too much. Repeated diarrhoea can cause one too. Most fissures sit at the back, in the midline, where the blood supply is weaker.",
          "The tear itself is small, so why does it hurt so much? The pain makes the ring of muscle around the opening, the internal sphincter, go into spasm. A tight muscle squeezes the blood supply to the tear and makes the next bowel movement harder. The tear, the tight muscle and the poor healing keep feeding each other. This is why some fissures last for months.",
        ],
      },
      {
        heading: "Acute and chronic fissures",
        paragraphs: [
          "A fissure that is less than about six weeks old is called acute. It usually looks like a clean, fresh cut and heals with softer stools, warm sitz baths and an ointment that relaxes the muscle.",
          "A fissure that lasts longer than six weeks is called chronic. The edges become raised, a small skin tag can form at the outer end, and the muscle fibres may be visible at the base. Chronic fissures still often heal without surgery, but they need a longer and more careful plan.",
        ],
      },
      {
        heading: "Who is more likely to get one",
        paragraphs: [
          "Fissures are common in young and middle aged adults, in people with constipation, after childbirth, and in people with a naturally tight sphincter. Low fibre meals, not drinking enough water, delaying the urge to go and long sitting on the toilet all add to the risk. Fissures in unusual places, or several at once, may point to another condition such as inflammatory bowel disease. They need a closer look.",
        ],
      },
      {
        heading: "How the diagnosis is made",
        paragraphs: [
          "Most fissures can be seen by gently parting the buttocks. Because the area is so tender, the surgeon will usually avoid an internal examination at the first visit. If the pain is severe, a fuller check may be done later under anaesthetic. A colonoscopy may be advised for older patients or for anyone with bleeding that does not match a fissure.",
        ],
      },
      {
        heading: "Treatment, step by step",
        paragraphs: [
          "Treatment begins with the stool. Eat fibre from fruit, vegetables, dal and whole grains. Drink two to three litres of fluid a day, and take a stool softener if needed. This makes every visit to the toilet easier. Warm sitz baths for ten minutes after each bowel movement relax the muscle and ease pain.",
          "The next step is a prescription ointment that relaxes the sphincter and improves blood flow to the tear. It is used for six to eight weeks. Some ointments can cause a headache for the first few days; your doctor will explain what to expect.",
          "If a chronic fissure has not healed after a proper course of ointment, your surgeon may offer a small operation called lateral internal sphincterotomy. The surgeon cuts a few fibres of the internal muscle to stop the spasm. It is usually done as day care. Most people heal within a few weeks, and the surgeon will discuss the small risk of reduced control of wind or stool before you decide.",
        ],
      },
      {
        heading: "Stopping it from coming back",
        paragraphs: [
          "Fissures return when constipation returns. Keep the habits that helped you heal. Eat fibre, drink enough water, go when you feel the urge, and do not sit on the toilet with a phone. If you notice the same sharp pain again, start sitz baths and softeners early and speak to your doctor.",
        ],
      },
    ],
  },
  {
    slug: "fistula",
    path: "/fistula",
    aboutType: "MedicalCondition",
    aboutName: "Anal fistula",
    summary: "A small tunnel between the inside of the back passage and the skin near the anus, usually left behind after an abscess (a swelling filled with pus). It does not close on its own. The surgeon plans the operation to clear it and protect your bowel control.",
    reviewLabel: "December 2026",
    alternateNames: ["fistula-in-ano", "bhagandar"],
    treatmentOptions: ["Drain the abscess", "Fistulotomy", "Seton", "Laser tract closure", "Flap or LIFT"],
    citations: [
      { name: "NHS, anal fistula treatment", url: "https://www.nhs.uk/conditions/anal-fistula/treatment/" },
    ],
    faqs: [
      { q: "Do I need an MRI?", a: "For many fistulas, yes. It shows exactly how the tunnel runs so the safest operation can be planned.", confirmed: true },
      { q: "Will I lose control of my bowels?", a: "The operation is chosen to protect the sphincter muscle. Your surgeon explains your individual risk before you decide.", confirmed: true },
      { q: "Is laser better than surgery?", a: "Laser suits some tunnels and spares muscle. For simple fistulas, fistulotomy has the lowest rate of the fistula coming back. It depends on your fistula.", confirmed: true },
      { q: "Can a fistula come back?", a: "Yes, in some people. Complex fistulas are more likely to need more than one procedure.", confirmed: true },
      { q: "How long until it heals?", a: "Usually a few weeks, sometimes longer for complex tunnels.", confirmed: true },
    ],
    guide: [
      {
        heading: "How a fistula forms",
        paragraphs: [
          "Inside the anal canal there are small glands that open just above the muscle. If one of these glands becomes blocked and infected, pus collects and forms an abscess. The abscess looks for the easiest way out and can burst through the skin near the anus. When it heals, a thin tunnel can remain between the inside of the canal and the skin outside. That tunnel is a fistula.",
          "About one in three people who have an anal abscess go on to develop a fistula. Less often, a fistula is linked to Crohn's disease, tuberculosis, previous surgery or radiation.",
        ],
      },
      {
        heading: "Signs to look for",
        paragraphs: [
          "The most common sign is a small opening near the anus that keeps leaking pus, blood or watery fluid, staining underwear. The skin around it can be sore and itchy. The opening may close for a while, then swelling and pain build up until it bursts again. Fever with a painful, hot swelling suggests a fresh abscess that needs draining soon.",
        ],
      },
      {
        heading: "Why antibiotics alone are not enough",
        paragraphs: [
          "Antibiotics can calm the infection for a while, so many people feel better after a course of tablets. But the tunnel is lined with tissue that does not heal on its own. Once the tablets stop, the leaking usually returns. That is why most fistulas need a procedure.",
        ],
      },
      {
        heading: "Mapping the tunnel",
        paragraphs: [
          "Fistulas are described by how they relate to the sphincter muscles that keep you in control. A low, simple fistula passes through only a small part of the muscle. A high or complex one crosses more muscle, has branches, or has more than one opening. The surgeon examines you and may advise an MRI of the pelvis to see the exact path before planning surgery. Knowing the exact path is the most important step in protecting your control.",
        ],
      },
      {
        heading: "Choosing the operation",
        paragraphs: [
          "For a simple, low fistula, fistulotomy opens the tunnel along its length so it heals from the base up. It has a low chance of the fistula returning.",
          "For complex fistulas, the aim is to close the tunnel and save as much muscle as possible. One option is a seton, a soft thread left in the tunnel to drain it. Another is the LIFT procedure, which closes the tunnel between the muscles. Other options are an advancement flap, and laser closure of the tunnel in suitable cases. More than one stage may be needed. Your surgeon will explain which option suits your fistula, why, and the chance of it coming back.",
        ],
      },
      {
        heading: "Healing and follow up",
        paragraphs: [
          "Most fistula operations are done as day care or with one night in hospital. The wound is usually left to heal from the inside. The team will show you how to keep it clean with sitz baths and simple dressings. Light work is often possible within a week or two. Regular check ups help the surgeon make sure the tunnel is healing from the base and not closing over at the top.",
        ],
      },
    ],
  },
  {
    slug: "pilonidal-sinus",
    path: "/pilonidal-sinus",
    aboutType: "MedicalCondition",
    aboutName: "Pilonidal sinus",
    summary: "Loose hair gets pushed into the skin of the buttock cleft and forms a small pocket. It can sit quietly, flare into a painful abscess, or keep leaking. It is common in young men and people who sit for long hours.",
    reviewLabel: "December 2026",
    alternateNames: ["pilonidal cyst", "pilonidal abscess", "jeep driver's disease", "tailbone cyst"],
    treatmentOptions: ["Watch and wait", "Drain the abscess", "Laser closure", "Pit picking or Bascom", "Excision"],
    citations: [
      { name: "NHS, pilonidal sinus treatment", url: "https://www.nhs.uk/conditions/pilonidal-sinus/treatment/" },
    ],
    faqs: [
      { q: "Do I need surgery if it does not hurt?", a: "Not always. Quiet pits are often just watched. Treatment is for pain, abscess or discharge.", confirmed: true },
      { q: "Can I go back to college or office soon?", a: "Most people return in about 2 weeks. Desk work with a cushion may be possible earlier.", confirmed: true },
      { q: "Will it come back?", a: "It can, with any method. Keeping the area clean and avoiding long sitting reduce the risk.", confirmed: true },
      { q: "Should I shave the area?", a: "Only as your doctor advises. Shaving can cause cuts and ingrown hairs.", confirmed: true },
      { q: "Is laser suitable for me?", a: "It suits many small and moderate sinuses. Large or branching sinuses may need excision.", confirmed: true },
    ],
    guide: [
      {
        heading: "What is happening under the skin",
        paragraphs: [
          "Pilonidal means a nest of hair. Loose hairs in the cleft between the buttocks are pushed into the skin by friction and pressure when you sit or move. The body treats the hair as something that does not belong there, and a small pit forms. Over time this pit can lead to a tunnel under the skin, called a sinus, that collects hair, sweat and debris and can become infected.",
        ],
      },
      {
        heading: "Who gets it",
        paragraphs: [
          "It is most common in young men between their late teens and thirties, but women get it too. Thick body hair, a deep cleft between the buttocks, sweating and a higher body weight add to the risk. So do long hours of sitting, such as driving or desk work. It often runs in families.",
        ],
      },
      {
        heading: "Signs to look for",
        paragraphs: [
          "Many people first notice one or more tiny holes in the skin at the top of the cleft. Some have no symptoms for years. When the area becomes infected, a painful, red, swollen lump forms near the tailbone and may burst and leak pus or blood. Some people have a sinus that discharges on and off for months.",
        ],
      },
      {
        heading: "Treating an abscess",
        paragraphs: [
          "A hot, painful swelling is an abscess and usually needs to be drained. This is a short procedure under local or general anaesthetic that releases the pus and gives fast relief. Antibiotics alone rarely settle a pilonidal abscess. Once the infection has calmed, the surgeon will plan treatment of the sinus itself.",
        ],
      },
      {
        heading: "Treating the sinus",
        paragraphs: [
          "The aim is to remove the pits and tunnels. Changing the shape of the cleft also makes it less likely that hair gets trapped again. Small, simple sinuses may need only a small procedure that cleans out the tunnels through the pits. Larger sinuses, or ones that come back, are usually removed completely. The surgeon can close the wound in the middle, or close it to one side using a flap such as the Limberg or Karydakis method. The wound can also be left open to heal from the base.",
          "Off midline closure has a lower chance of the problem returning than a wound stitched in the midline, but it is a larger operation. Your surgeon will explain the choice based on the size of your sinus and how many times it has come back.",
        ],
      },
      {
        heading: "Recovery after surgery",
        paragraphs: [
          "A closed wound usually heals in two to three weeks. An open wound can take several weeks and needs regular dressings. A nurse or family member can help with these. Most people return to desk work within one to two weeks after a closed repair. Sitting directly on the wound may be uncomfortable at first, so a cushion and short breaks help.",
        ],
      },
      {
        heading: "Lowering the chance of it returning",
        paragraphs: [
          "Keep the area clean and dry, and remove hair from the cleft for some months after healing. This lowers the chance of it coming back. Laser hair removal or regular trimming are both used. Avoid sitting for very long periods without a break, and keep follow up visits so that any new pit is treated early.",
        ],
      },
    ],
  },
  {
    slug: "hernia",
    path: "/hernia",
    aboutType: "MedicalCondition",
    aboutName: "Hernia",
    summary: "A bulge where tissue from inside pushes through a weak spot in the tummy wall. It often grows when you cough or stand and goes back when you lie down. It does not heal on its own, so doctors usually advise a planned repair.",
    reviewLabel: "December 2026",
    alternateNames: ["inguinal hernia", "umbilical hernia", "incisional hernia", "aant utarna"],
    treatmentOptions: ["Watchful waiting", "Laparoscopic mesh repair", "Open mesh repair", "Wall reconstruction"],
    citations: [
      { name: "NHS, inguinal hernia repair recovery", url: "https://www.nhs.uk/conditions/inguinal-hernia-repair/recovery/" },
    ],
    faqs: [
      { q: "Is mesh safe?", a: "Mesh repair is the standard method for most hernias and lowers the chance of the hernia returning. Your surgeon explains the small risks.", confirmed: true },
      { q: "Can I wait?", a: "Small, painless groin hernias can sometimes be watched. Femoral hernias and painful hernias should be repaired sooner.", confirmed: true },
      { q: "Keyhole or open?", a: "Keyhole suits most groin, navel and many scar hernias. Open repair may be better in some situations.", confirmed: true },
      { q: "When can I drive?", a: "When you can do an emergency stop without pain, often after 1 to 2 weeks. Check your insurance.", confirmed: true },
      { q: "Can it come back?", a: "It can, but mesh repair makes this less likely.", confirmed: true },
    ],
    guide: [
      {
        heading: "Why a hernia forms",
        paragraphs: [
          "The tummy wall is made of layers of muscle and strong tissue that keep the organs in place. A hernia forms where one of these layers is weak, so that fat or a loop of bowel pushes through and makes a bulge. Some weak spots are present from birth, such as the inguinal canal in men and the area around the navel. Others develop over time from strain, ageing or an earlier operation.",
          "Anything that raises the pressure inside the tummy makes a hernia more likely or bigger. Examples are a long term cough, constipation, heavy lifting, pregnancy and being overweight. Straining to pass urine with an enlarged prostate can also do this.",
        ],
      },
      {
        heading: "Signs to look for",
        paragraphs: [
          "The usual sign is a soft lump that appears when you stand, cough or strain, and goes back when you lie down. It may ache, feel heavy, or burn, especially at the end of the day. Some hernias cause no pain at all and are found during a check up.",
        ],
      },
      {
        heading: "When a hernia is an emergency",
        paragraphs: [
          "Rarely, the tissue gets trapped in the weak spot and its blood supply is cut off. This is called a strangulated hernia. Get emergency care straight away if the lump becomes firm, tender and will not go back, or if the skin over it turns red or dark. Do the same if you have vomiting, a swollen tummy or cannot pass wind. Femoral hernias have a higher chance of this, so doctors advise early repair for them.",
        ],
      },
      {
        heading: "How the diagnosis is made",
        paragraphs: [
          "Most hernias are diagnosed by examination. The surgeon feels the area while you stand and cough. An ultrasound may be used if the bulge is small or if the cause of the pain is unclear. A CT scan helps plan the repair of large or recurrent hernias in the tummy wall.",
        ],
      },
      {
        heading: "Why surgery is usually advised",
        paragraphs: [
          "A hernia does not heal on its own and tends to grow over time. A belt or truss can hold it in for a while but does not repair the weak spot and is not suitable for long term use. If a small hernia causes no symptoms, your surgeon may discuss watching and waiting, especially for an older person with other health problems. For most people, a planned repair is safer than waiting for a problem.",
        ],
      },
      {
        heading: "Keyhole and open repair",
        paragraphs: [
          "In keyhole, or laparoscopic, repair the surgeon works through three small cuts and places a light mesh behind the weak area from the inside. Recovery is often quicker, with less pain and an earlier return to work, and both sides can be repaired in one sitting if needed. Open repair is done through one cut over the hernia and is also a well tested method, used when keyhole surgery is not suitable.",
          "Mesh reinforces the repair and lowers the chance of the hernia coming back. Your surgeon will explain which repair suits you and the type of anaesthetic. They will also explain what risks such as long term groin pain, or the hernia coming back, mean for you.",
        ],
      },
    ],
  },
  {
    slug: "gallstones",
    path: "/gallstones",
    aboutType: "MedicalCondition",
    aboutName: "Gallstones",
    summary: "Small stones that form in the gallbladder, a pouch under the liver that stores bile. Many cause no trouble. When they block the way out, they cause pain under the right ribs, often after fatty food. Repeated attacks usually mean the gallbladder should come out.",
    reviewLabel: "December 2026",
    alternateNames: ["cholelithiasis", "biliary colic", "pitt ki pathri", "Pittashay ki pathri"],
    treatmentOptions: ["Watch", "Diet during attacks", "Laparoscopic removal", "ERCP", "Open surgery"],
    citations: [
      { name: "NHS 111 Wales, gallbladder removal", url: "https://111.wales.nhs.uk/gallbladderremoval(cholecystectomy)/" },
    ],
    faqs: [
      { q: "Do silent stones need surgery?", a: "Usually not. Surgery is for stones that cause pain or complications.", confirmed: true },
      { q: "Will I need a special diet after?", a: "Most people return to a normal diet. Some feel better with smaller, lower fat meals for a while.", confirmed: true },
      { q: "Is keyhole surgery always possible?", a: "Usually. Sometimes an inflamed gallbladder needs an open operation. Your surgeon will explain.", confirmed: true },
      { q: "How soon can I go back to work?", a: "Many people return within 1 to 2 weeks, depending on the job.", confirmed: true },
      { q: "Can stones come back after removal?", a: "The gallbladder is gone, so new gallbladder stones cannot form. Rarely, stones can form in the ducts.", confirmed: true },
    ],
    guide: [
      {
        heading: "What the gallbladder does",
        paragraphs: [
          "The gallbladder is a small pouch under the liver. It stores bile, a fluid made by the liver that helps digest fat. After a meal, the gallbladder squeezes bile into the bowel through a tube called the bile duct. Gallstones form when the bile has too much cholesterol or bile pigment, or when the gallbladder does not empty well. They can be as small as sand or as large as a golf ball.",
        ],
      },
      {
        heading: "Who gets gallstones",
        paragraphs: [
          "Gallstones are more common in women, after pregnancy, and in people over 40. Diabetes, a higher body weight, fast weight loss and a family history also raise the chance. They are often found by chance during an ultrasound done for another reason.",
        ],
      },
      {
        heading: "Symptoms",
        paragraphs: [
          "Most stones cause no trouble. When a stone blocks the outlet of the gallbladder, it causes biliary colic. This is a strong pain under the right ribs or in the upper middle of the tummy. It often comes after a fatty or heavy meal, or at night. It can spread to the right shoulder blade and last from half an hour to a few hours. Nausea and vomiting are common.",
          "Pain that lasts longer than a few hours with fever suggests an inflamed gallbladder. Yellow eyes or skin, dark urine, pale stool, or severe pain spreading to the back can mean a stone has moved into the bile duct or caused pancreatitis. These need urgent care.",
        ],
      },
      {
        heading: "Tests",
        paragraphs: [
          "An ultrasound of the abdomen is the main test and shows stones in most people. Blood tests check the liver and pancreas. If your doctor suspects a stone in the bile duct, you may need an MRCP scan, which is a special MRI. An ERCP can then remove the stone through an endoscope before the gallbladder is taken out.",
        ],
      },
      {
        heading: "Why the gallbladder is removed",
        paragraphs: [
          "Medicines and diet changes do not dissolve most gallstones reliably, and once stones have caused pain, further attacks are likely. Removing the gallbladder, called cholecystectomy, is the standard treatment for stones that cause symptoms. Silent stones are usually left alone, except in some special situations your doctor will explain.",
        ],
      },
      {
        heading: "Keyhole removal and life afterwards",
        paragraphs: [
          "Surgeons remove most gallbladders by keyhole surgery through three or four small cuts, under general anaesthetic. Many people go home the same day or the next morning and return to desk work within one to two weeks. Rarely, the surgeon needs to switch to an open operation for safety.",
          "You can live a normal life without a gallbladder. Bile then flows straight from the liver into the bowel. Some people notice looser stools after fatty meals for a few weeks, which usually settles. A balanced diet with smaller, regular meals helps during recovery.",
        ],
      },
    ],
  },
  {
    slug: "appendicitis",
    path: "/appendicitis",
    aboutType: "MedicalCondition",
    aboutName: "Appendicitis",
    summary: "A swollen, infected appendix, the small pouch on the large bowel. Pain usually starts around the navel and settles in the lower right side, getting worse over hours. It is a medical emergency. Most people need the appendix removed.",
    reviewLabel: "December 2026",
    alternateNames: ["acute appendicitis", "appendix pain"],
    treatmentOptions: ["Assess fast", "Antibiotics", "Laparoscopic removal", "Open or drainage"],
    citations: [
      { name: "NHS, appendicitis", url: "https://www.nhs.uk/conditions/appendicitis/" },
    ],
    faqs: [
      { q: "Can appendicitis settle on its own?", a: "Rarely, and it is risky to wait. Pain that keeps getting worse should be seen the same day.", confirmed: true },
      { q: "Do I always need surgery?", a: "Surgery is the usual treatment. Antibiotics alone may suit some mild cases, but it can return.", confirmed: true },
      { q: "How long will I be in hospital?", a: "Often one day after keyhole surgery; longer if the appendix has burst.", confirmed: true },
      { q: "When can I go back to work?", a: "Usually within 1 to 2 weeks after uncomplicated surgery.", confirmed: true },
      { q: "Is it different in children or pregnancy?", a: "Symptoms can be milder or unusual. Seek help early if unsure.", confirmed: true },
    ],
    guide: [
      {
        heading: "What the appendix is",
        paragraphs: [
          "The appendix is a thin pouch, about the length of a finger, that comes off the first part of the large bowel on the lower right side of the tummy. Its exact role is not fully understood, and people live normally without it. Appendicitis means the appendix has become inflamed, usually because its opening is blocked by hard stool, swollen lymph tissue or, rarely, something else.",
        ],
      },
      {
        heading: "How the pain usually moves",
        paragraphs: [
          "Appendicitis often starts as a vague pain around the navel, with loss of appetite and nausea. Over the next several hours the pain moves to the lower right side and becomes sharp and constant. It gets worse with walking, coughing or going over bumps in the road. A mild fever is common.",
          "Not everyone follows this pattern. Children, older people, pregnant women and people whose appendix lies in an unusual place may have pain elsewhere or milder signs. This is why a doctor's examination matters.",
        ],
      },
      {
        heading: "Why speed matters",
        paragraphs: [
          "If an inflamed appendix is not treated, it can burst, usually within one to three days of the pain starting. Infection then spreads inside the tummy, causing peritonitis, or a collection of pus forms. Both make the illness more serious and the recovery longer. Do not take strong painkillers or laxatives and wait at home if you suspect appendicitis. Seek medical care the same day.",
        ],
      },
      {
        heading: "How the diagnosis is made",
        paragraphs: [
          "The doctor examines your tummy and checks for tenderness in the lower right. Blood tests look for signs of infection, and a urine test helps rule out a kidney or bladder problem. An ultrasound is often the first scan, especially for younger patients and women. A CT scan gives a clearer picture when the diagnosis is uncertain. For women, a pregnancy test and a check of the ovaries are part of the work up, as these can cause similar pain.",
        ],
      },
      {
        heading: "Treatment",
        paragraphs: [
          "The usual treatment is to remove the appendix, an operation called appendicectomy. Most are done by keyhole surgery through three small cuts, under general anaesthetic. Antibiotics are given before and after. Many people go home within one or two days if the appendix had not burst.",
          "For some people with mild, uncomplicated appendicitis seen on a scan, antibiotics alone may be discussed. This avoids surgery for many, but there is a chance the appendicitis returns, so your surgeon will help you weigh it up. If an abscess has formed, it may first be drained and the appendix removed later.",
        ],
      },
      {
        heading: "Recovery",
        paragraphs: [
          "After keyhole surgery most people walk the same day and eat light food the next day. They go back to school or desk work within one to two weeks. Avoid heavy lifting for a few weeks. Call your doctor if you develop fever, worsening pain, redness or discharge from a wound, or vomiting after you go home.",
        ],
      },
    ],
  },
  {
    slug: "varicose-veins",
    path: "/varicose-veins",
    aboutType: "MedicalCondition",
    aboutName: "Varicose veins",
    summary: "Swollen, twisted veins, usually in the legs, caused by weak valves that let blood pool. They can ache, itch and swell by evening. Over years they can change the skin near the ankle. A simple scan shows which veins are affected and guides treatment.",
    reviewLabel: "December 2026",
    alternateNames: ["varicosity", "spider veins", "nason ka phoolna"],
    treatmentOptions: ["Doppler scan", "Endothermal ablation", "Foam sclerotherapy", "Surgery", "Stockings"],
    citations: [
      { name: "NICE, varicose veins", url: "https://www.nice.org.uk/guidance/cg168/ifp/chapter/Treatments" },
    ],
    faqs: [
      { q: "Is laser treatment painful?", a: "It is done under local anaesthetic. Most feel tightness or bruising for a few days.", confirmed: true },
      { q: "Will the veins come back?", a: "Treated veins usually stay closed, but new varicose veins can develop over the years.", confirmed: true },
      { q: "Do I need to stay in hospital?", a: "Usually not. Most walk out the same day.", confirmed: true },
      { q: "Can I fly after treatment?", a: "Ask your surgeon. Long flights are usually avoided for a short time after treatment.", confirmed: true },
      { q: "Are stockings enough?", a: "They ease symptoms but do not fix the faulty vein. National guidance offers them long term only if other treatments do not suit.", confirmed: true },
    ],
    guide: [
      {
        heading: "Why veins become varicose",
        paragraphs: [
          "Leg veins carry blood back up to the heart against gravity. Tiny one way valves inside them stop the blood from falling back down. When these valves weaken, blood pools in the surface veins, which stretch and become swollen and twisted. The main surface vein involved is usually the great saphenous vein on the inner side of the leg.",
          "Varicose veins run in families and are more common in women, during and after pregnancy, with age and with a higher body weight. Jobs that need long hours of standing also raise the risk, such as teaching, shop work, security and traffic duty.",
        ],
      },
      {
        heading: "Symptoms",
        paragraphs: [
          "Many people have visible veins with few symptoms. Others feel aching, heaviness, burning, throbbing, cramps at night, itching, or ankle swelling that is worse in the evening and in hot weather. Symptoms usually ease when you raise your legs.",
        ],
      },
      {
        heading: "Signs that need attention",
        paragraphs: [
          "Look for skin changes around the ankle, such as brown staining, dry and itchy eczema, or hard, tight skin. They show that the pressure in the veins is affecting the skin. An open sore near the ankle that is slow to heal is a venous ulcer. These should be checked soon. A vein that bleeds should be pressed firmly with the leg raised, and medical help sought. A painful, hot, hard lump along a vein can be a clot in the surface vein. A swollen, painful calf can be a deep vein clot, which needs urgent care.",
        ],
      },
      {
        heading: "The Doppler scan",
        paragraphs: [
          "Before any treatment, a colour Doppler ultrasound scan maps the veins, shows which valves are leaking, and checks the deep veins. It is painless and takes about half an hour. The treatment plan is based on this map, not on how the veins look from outside.",
        ],
      },
      {
        heading: "Treatment options",
        paragraphs: [
          "Compression stockings ease symptoms and are useful during pregnancy or while waiting for treatment, but they do not close the faulty vein. Guidance from bodies such as NICE recommends offering endothermal ablation first for most people with symptoms. In endovenous laser ablation, the doctor numbs the area and passes a thin fibre into the vein through a needle prick, guided by ultrasound. Heat then seals the vein from the inside. Blood then flows through healthy deep veins.",
          "If ablation is not suitable, ultrasound guided foam sclerotherapy, where a medicine is injected to close the vein, may be offered. Traditional surgery to tie and strip the vein is now used less often. Smaller side branches may be removed through tiny cuts or treated with foam at the same time or later.",
        ],
      },
      {
        heading: "After treatment",
        paragraphs: [
          "Most people walk out of the procedure room and return to normal activity within a day or two. You may be asked to wear a stocking for a short time. Bruising and a pulling feeling along the treated vein are common for a couple of weeks. Walking every day, avoiding long periods of standing still, and raising your legs when resting help keep new veins from forming.",
        ],
      },
    ],
  },
  {
    slug: "diabetic-foot",
    path: "/diabetic-foot",
    aboutType: "MedicalCondition",
    aboutName: "Diabetic foot",
    summary: "Diabetes can dull feeling in the feet and slow blood flow. A blister or crack you do not feel can become an ulcer or infection quickly. Early care, careful cleaning and taking pressure off the wound give it the strongest chance to heal.",
    reviewLabel: "December 2026",
    alternateNames: ["diabetic foot ulcer", "diabetic wound", "neuropathic ulcer"],
    treatmentOptions: ["Daily checks", "Wound care", "Debridement", "Antibiotics", "Offloading"],
    citations: [
      { name: "NHS England, high risk diabetes foot care", url: "https://www.england.nhs.uk/wp-content/uploads/sites/49/2019/07/high-risk-diabetes-foot-care-leaflet.pdf" },
    ],
    faqs: [
      { q: "How long does an ulcer take to heal?", a: "It varies from weeks to months, depending on size, blood flow, infection and sugar control.", confirmed: true },
      { q: "Do I need to stay in hospital?", a: "Most ulcers are treated as an outpatient. Serious infection may need admission.", confirmed: true },
      { q: "Why must I avoid walking on it?", a: "Pressure keeps the wound open. Offloading is one of the most important parts of healing.", confirmed: true },
      { q: "Can I cut my own nails?", a: "Only if your doctor or podiatrist says it is safe. Otherwise have them done professionally.", confirmed: true },
      { q: "Will I need an amputation?", a: "Early care greatly reduces that risk. That is why new wounds should be seen quickly.", confirmed: true },
    ],
    guide: [
      {
        heading: "Why diabetes puts feet at risk",
        paragraphs: [
          "High blood sugar over many years damages the nerves and the small blood vessels in the legs. Damaged nerves, called neuropathy, mean you may not feel a stone in your shoe, a blister, a cut or a burn from a hot floor. Poor blood flow means a wound heals slowly and fights infection less well. Dry, cracked skin and changes in the shape of the foot add more pressure points.",
          "Together these turn a small injury into a foot ulcer that can become infected. Most leg amputations in people with diabetes start with a foot ulcer, and most of these can be prevented with daily care and early treatment.",
        ],
      },
      {
        heading: "Checking your own feet every day",
        paragraphs: [
          "Look at the top, sole and between the toes every day, in good light. Use a mirror or ask a family member if you cannot see the sole. Look for cuts, blisters, redness, swelling, cracks, corns, calluses, colour change, or any wet patch on your sock. Feel for areas that are warmer than the rest of the foot.",
        ],
      },
      {
        heading: "Simple daily habits",
        paragraphs: [
          "Wash your feet daily in lukewarm water, testing the temperature with your elbow, and dry well between the toes. Use a plain moisturiser on dry skin but not between the toes. Cut nails straight across. Never walk barefoot, even at home or at the temple, and check inside your footwear before putting it on. Choose soft, well fitting shoes with a closed toe and avoid tight straps. Do not use blades, corn caps or home remedies on corns. Keep blood sugar, blood pressure and cholesterol under control, and stop smoking.",
        ],
      },
      {
        heading: "Foot risk checks",
        paragraphs: [
          "If you have diabetes, a trained professional should examine your feet at least once a year. The check tests feeling with a thin filament, feels the pulses, looks at skin and foot shape, and reviews footwear. Based on this, your risk is graded as low, moderate, high or active. Your grade decides how often you need a check.",
        ],
      },
      {
        heading: "When a wound appears",
        paragraphs: [
          "Any new wound, blister, swelling, colour change, or a foot that is suddenly hot and red should be seen by a doctor within a day. Do not wait for pain, as nerve damage can hide it. Fever, spreading redness, a bad smell, black skin or high sugar readings that will not come down are signs of serious infection and need urgent care.",
        ],
      },
      {
        heading: "How ulcers are treated",
        paragraphs: [
          "Treatment depends on the depth of the wound, the blood flow and any infection. It usually includes cleaning the wound and removing dead tissue, called debridement. You also need suitable dressings, and a special boot, cast or footwear to take pressure off the area. Infection is treated with antibiotics, and X rays or scans check whether bone is involved. If blood flow is poor, the blood vessels are checked too. Good sugar control throughout supports healing. Once healed, protective footwear and regular checks help stop the ulcer returning.",
        ],
      },
    ],
  },
  {
    slug: "endoscopy",
    path: "/endoscopy",
    aboutType: "DiagnosticProcedure",
    aboutName: "Endoscopy and colonoscopy",
    summary: "A thin, flexible tube with a camera looks inside the food pipe and stomach, or the large bowel. It finds the cause of acidity, bleeding, anaemia or bowel changes. The doctor can often remove small growths in the same test.",
    reviewLabel: "December 2026",
    alternateNames: ["upper GI endoscopy", "OGD", "colonoscopy", "doorbeen test", "gastroscopy"],
    treatmentOptions: ["Consultation", "Preparation", "The test", "Results"],
    citations: [
      { name: "NHS, what happens during a gastroscopy", url: "https://www.nhs.uk/tests-and-treatments/gastroscopy/what-happens/" },
    ],
    faqs: [
      { q: "Will I be awake?", a: "You can have a throat spray, sedation, or both. With sedation most people are relaxed and remember little.", confirmed: true },
      { q: "Is the bowel preparation unpleasant?", a: "It means frequent trips to the toilet the evening before. Stay near a toilet and drink plenty of clear fluids.", confirmed: true },
      { q: "Should I stop my medicines?", a: "Some, like blood thinners or diabetes medicines, may need changes. The clinic will advise you; do not stop them on your own.", confirmed: true },
      { q: "When will I get results?", a: "What was seen is explained the same day. Biopsy results usually take a few days.", confirmed: true },
      { q: "Can a polyp be removed in the same test?", a: "Most small polyps can be removed during colonoscopy.", confirmed: true },
    ],
    guide: [
      {
        heading: "What these tests are",
        paragraphs: [
          "An endoscopy uses a thin, flexible tube with a light and a camera at its tip. An upper GI endoscopy, also called gastroscopy, looks at the food pipe, stomach and the first part of the small bowel through the mouth. A colonoscopy looks at the whole large bowel through the back passage. Both allow the doctor to see the lining clearly, take small tissue samples called biopsies, and treat some problems during the same test.",
        ],
      },
      {
        heading: "Why a doctor may advise one",
        paragraphs: [
          "Doctors often advise an upper endoscopy for acidity or indigestion that does not settle with treatment, or for trouble or pain while swallowing. Other reasons are repeated vomiting, vomiting blood, black stool, weight loss without a clear cause, or low blood count. Doctors advise a colonoscopy for bleeding from the back passage, a lasting change in bowel habit, or anaemia without a clear cause. A family history of bowel cancer, or polyps found before, are other reasons. Both tests can be done in one visit when needed.",
        ],
      },
      {
        heading: "Getting ready",
        paragraphs: [
          "For a gastroscopy you will be asked not to eat for about six hours before, and to stop drinking a couple of hours before. For a colonoscopy, the bowel must be completely clean so the lining can be seen. The day before, you eat light, low fibre food and then drink a laxative solution in measured doses, which causes frequent loose motions. Clear liquids are allowed until a set time. The clinic will give written instructions.",
          "Tell the team about all your medicines, especially blood thinners, diabetes medicines and iron tablets, as some may need to be paused or adjusted. Do not stop any medicine without advice.",
        ],
      },
      {
        heading: "During the test",
        paragraphs: [
          "Most tests are done with sedation, which makes you relaxed and drowsy, or with a throat spray for a gastroscopy. A gastroscopy usually takes ten to fifteen minutes. A colonoscopy takes around twenty to forty minutes. Air or carbon dioxide is used to open the bowel, which can cause brief cramps. Polyps, which are small growths that can turn into cancer over years, can often be removed painlessly with a tiny wire loop.",
        ],
      },
      {
        heading: "Afterwards",
        paragraphs: [
          "You rest for an hour or two while the sedation wears off. Bloating and passing wind are normal for a few hours. After sedation you should not drive, travel alone or sign important papers for the rest of the day, so bring someone with you. The doctor will explain what was seen, and biopsy results usually take several days.",
        ],
      },
      {
        heading: "Risks, kept in proportion",
        paragraphs: [
          "These are common and generally safe tests. Rare risks include bleeding, especially after polyp removal, a small tear in the bowel wall, and reactions to the sedation. Call the clinic or seek urgent care if you have severe tummy pain, fever, or more than a small amount of bleeding after the test.",
        ],
      },
    ],
  },
  {
    slug: "circumcision",
    path: "/circumcision",
    aboutType: "MedicalProcedure",
    aboutName: "Circumcision",
    summary: "Circumcision is the removal of the foreskin. Doctors usually advise it when the foreskin is too tight, keeps getting infected or is scarred, and creams have not helped. It is a short day care procedure, done in private, with healing over a few weeks.",
    reviewLabel: "December 2026",
    alternateNames: ["phimosis", "balanitis", "paraphimosis", "lichen sclerosus"],
    treatmentOptions: ["Hygiene", "Steroid cream", "Treat the cause", "Circumcision"],
    citations: [
      { name: "NHS, circumcision in men", url: "https://www.nhs.uk/conditions/circumcision-in-men/" },
    ],
    faqs: [
      { q: "Is it painful?", a: "You feel nothing during the procedure. Soreness afterwards is managed with tablets and usually settles within days.", confirmed: true },
      { q: "Will I need to stay overnight?", a: "Usually not. Most go home the same day.", confirmed: true },
      { q: "When can I go back to work?", a: "Usually after about a week.", confirmed: true },
      { q: "When is sex safe again?", a: "After at least 4 weeks, once fully healed.", confirmed: true },
      { q: "Are there alternatives?", a: "Steroid creams help many tight foreskins. Some men suit foreskin preserving surgery. Dr. Chowdhry will discuss options.", confirmed: true },
    ],
    guide: [
      {
        heading: "Common medical reasons",
        paragraphs: [
          "Circumcision is the removal of the foreskin, the fold of skin that covers the head of the penis. In adults it is usually advised for medical reasons. The most common is phimosis, where the foreskin is too tight to pull back, causing pain, splitting, trouble with hygiene or difficulty passing urine. Another reason is repeated balanitis, which is swelling and redness of the head and foreskin. Lichen sclerosus, a skin condition that scars and tightens the foreskin, is another. So is paraphimosis that has happened before.",
          "People with diabetes are more prone to infection and splitting of the foreskin, and this is a frequent reason for referral.",
        ],
      },
      {
        heading: "What can be tried first",
        paragraphs: [
          "Not every tight foreskin needs surgery. A steroid cream applied for several weeks often loosens mild phimosis. Gentle hygiene, avoiding harsh soaps, and treating any fungal infection help with balanitis. Good sugar control is important for people with diabetes. If these steps have not helped, or the skin is scarred, surgery becomes the usual option. In some cases, a smaller operation that widens the foreskin without removing it may be discussed.",
        ],
      },
      {
        heading: "Paraphimosis is an emergency",
        paragraphs: [
          "If a tight foreskin is pulled back and cannot be returned over the head, the head can swell and its blood flow is affected. This is called paraphimosis. Seek emergency care straight away. A doctor can usually reduce it gently, and circumcision may be advised later to stop it happening again.",
        ],
      },
      {
        heading: "The procedure",
        paragraphs: [
          "Adult circumcision is usually done as day care. It is done under general anaesthetic, or with a local anaesthetic block that numbs the area. The surgeon removes the foreskin and closes the edges with fine dissolving stitches. The procedure takes around thirty minutes, and most people go home the same day.",
        ],
      },
      {
        heading: "Recovery at home",
        paragraphs: [
          "Some swelling and bruising is normal and settles over one to two weeks. Simple painkillers are usually enough. You will be told how to keep the area clean, when to shower and how to care for the dressing. Loose cotton underwear helps. The stitches dissolve within a few weeks. Most people go back to desk work within about a week. Avoid sport and heavy lifting for about two weeks. Avoid sex for about four to six weeks, until you have healed fully.",
          "Call the clinic if you notice bleeding that does not stop with gentle pressure, increasing redness or discharge, fever, or difficulty passing urine.",
        ],
      },
      {
        heading: "Questions men often ask",
        paragraphs: [
          "Will it change sensation or function? For most men, circumcision done for a medical reason relieves pain, splitting and repeated infection. Daily life and sexual function return to normal once healing is complete. Sensation can feel different for the first few weeks while the skin adjusts.",
          "Is it done with stitches or a device? Most adult procedures use fine dissolving stitches. Your surgeon will explain the method planned for you and what the area will look like as it heals. They will also tell you when you can go back to work, the gym and normal life.",
        ],
      },
      {
        heading: "Talking about it",
        paragraphs: [
          "Many men feel shy and delay seeing a doctor for these problems. Consultations are private, and you talk to the surgeon. You can bring a family member or come alone. Ask any questions about the procedure, recovery or daily life before you decide.",
        ],
      },
    ],
  },];

export function treatmentBySlug(slug: string): TreatmentEntry | undefined {
  return treatments.find((t) => t.slug === slug);
}
