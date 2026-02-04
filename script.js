document.addEventListener("DOMContentLoaded", function () {
  const contentArea = document.getElementById("contentArea");
  const tocSelect = document.getElementById("toc");
  const searchInput = document.getElementById("searchInput");
  const suggestions = document.getElementById("suggestions");
  const settingsBtn = document.getElementById("settingsBtn");
  const sidePanel = document.getElementById("sidePanel");
  const closePanel = document.getElementById("closePanel");
  const darkModeIcon = document.getElementById("darkModeIcon");
  const fontSizeRange = document.getElementById("fontSizeRange");
  const resetSearch = document.getElementById("resetSearch");
  const languageSelect = document.getElementById("languageSelect");

  let currentLang = "en";

  const contentDetails = {
    en: {
      "1.1": `<h2>1.1 Introduction: </h2>
      <img src="/picture7.jpg" alt="Logo" class="picture1"/>    
      <p>Maternal health refers to the health of women during pregnancy, childbirth and the postnatal period. 
            Each stage should be a positive experience, ensuring women and their babies reach their full potential for health and well-being. 
            Although important progress has been made in the last two decades, about 287 000 women died during and following pregnancy and childbirth in 2020. This number is unacceptably high.
            The most common direct causes of maternal injury and death are excessive blood loss, infection, high blood pressure, unsafe abortion, and obstructed labour, as well as indirect causes such as anemia, malaria, and heart disease. 
            Most maternal deaths are preventable with timely management by a skilled health professional working in a supportive environment. </p>`,
      
      "1.2": `<h2>1.2 Audience: </h2><p>Health care providers, women of reproductive age, partners, caregivers</p>`,
      "1.3": `<h2>1.3 Purpose: </h2><p>To empower clients with evidence-based, client-centered information across the reproductive and maternal health continuum.</p>`,
      "1.4": `<h2>1.4 Development Approach: </h2><p>Based on WHO guideline development standards, GRADE system, and meta-analysis data.</p>`,
      
      "2.1": `<h2>2.1 PRECONCEPTION CARE</h2>
      <img src="/picture8.avif" alt="Logo" class="picture1"/>
      <p>Preconception care is a set of interventions that are to be provided before pregnancy, to promote the health and 
      well-being of women and couples, as well as to improve the pregnancy and child-health outcomes. 
      <ul>
          <li><strong>Adolescence</strong> is a natural extension of the pre-pregnancy phase of the life-course continuum.</li> 
          <li>During adolescence, in addition to initiation of sexual behaviour, it is recognized that several health-risk behaviours related to noncommunicable diseases, substance use, injuries, etc. are also initiated and may have lifelong implications.</li> 
          <li>This phase of human life offers an excellent opportunity to promote adoption of healthy behaviours, to ensure health during adolescence, adulthood and later life.</li> 
          <li> Evidence-based interventions can be provided as a package in primary health-care settings during the periods of adolescence (for healthy transition to adulthood), pre-pregnancy and inter-pregnancy care, and could be offered to adolescents in an age-appropriate manner.</li> 
          <li> A regional expert consultation was organized to review the evolving global and regional vision for preconception care, and to discuss the content of services for preconception care, to be delivered through "healthy transitions for adolescents" and "pre-pregnancy" care packages.</li>
          <li> This report presents the proceedings and recommendations from the Regional expert consultation, as well as the background knowledge on preconception care
      </ul>
      </p>`,
      "2.2": `<h2>2.2 Message for Client</h2><p><strong>A key message for clients on preconception care is to prioritize their health before pregnancy, which can significantly improve outcomes for both the mother and baby.</strong></ul>
      <li><strong>This involves:</strong> 
      <ul>
            <li><strong>Healthy lifestyle:</strong> Encourage clients to adopt a healthy diet, exercise regularly, and maintain a healthy weight.
            <li><strong>Quit harmful substances:</strong> Advise against smoking, alcohol consumption, and recreational drug use, as these can negatively impact fertility and fetal development.
            <br><br><img src="/picture10.avif" alt="Logo" class="picture1"/>
            <li><strong>Nutritional counseling:</strong> Provide guidance on essential nutrients, including folic acid, which is crucial for preventing neural tube defects. 
             <br><br><img src="/picture13.avif" alt="Logo" class="picture1"/>
            <li><strong>Manage chronic conditions:</strong> Work with clients to manage any existing medical conditions like diabetes, hypertension, or thyroid issues, as these can affect pregnancy. 
            <li><strong>Address behavioral factors:</strong>Discuss stressors, substance use, and other behavioral factors that can impact health and pregnancy outcomes. 
            <li><strong>Screen for and manage infectious diseases:</strong>Provide information and screening for sexually transmitted infections and other infectious diseases that can be transmitted during pregnancy. 
            <li><strong>Periodic health assessments:</strong> Encourage clients to schedule regular health check-ups to monitor their overall health and address any concerns before pregnancy. 
            <li><strong>Family planning:</strong> Discuss options for family planning and support access to birth control. 
            <li><strong>Early access to care:</strong> Emphasize the importance of seeking early prenatal care for a healthy pregnancy. 
            <li><strong>Mental health:</strong> Address any mental health concerns or stressors, as these can affect both the mother and the developing baby. 
        <div class="textbox">
            <strong>Note:</strong> By focusing on these key areas, clients can improve their overall health and prepare for a healthy pregnancy, 
            leading to better outcomes for themselves and their babies.<br><br>
             <img src="/picture6.avif" alt="Logo" class="picture2"/> <img src="/picture5.png" alt="Logo" class="picture2"/>   <img src="/picture1.jpg" alt="Logo" class="picture2"/> <img src="/picture2.jpg" alt="Logo" class="picture2"/> <img src="/picture3.jpg" alt="Logo" class="picture2"/> 
        </div>
            </ul>
            </p>`,
      "3.1": `<h2>3.1 <strong>ANTENATAL CARE</strong></h2> 
            <p><strong>Key Principles of Antenatal Care: </strong>Antenatal care (ANC) is a health service provided to pregnant women in the continuum of maternity care.
            <ol>
                <li><strong>Implementing the new ANC model of eight contacts schedule:</strong> ANC services should be 
                   provided through the eight contacts schedule for all pregnant women who do not have 
                   any pregnancy-associated complications.</li>
                <li><strong>ANC care should be woman-centered: </strong> woman-centered care is a term that describes a 
                      philosophy of maternity care that promotes a holistic approach by recognizing and 
                      addressing each woman’s social, emotional, physical, psychological, spiritual, and cultural 
                      needs and expectations. Woman-centered care should focus on the woman's unique 
                      needs, expectations and aspirations; recognizes her right to self-determination in terms of 
                      choice, control, and continuity of care.</li>
                <li> <strong>De-medicalized ANC: </strong> care for normal pregnancy and birth should be de-medicalized and 
                      avoid over medicalization, meaning that essential care should be provided with the 
                      minimum set of interventions necessary and that less rather than more technology be 
                      applied whenever possible, and avoiding unnecessary clinical interventions. </li>
                <li><strong>ANC should be providing efficient and timely care: </strong> to all pregnant women.</li>
                <li><strong>ANC should be evidence-based: </strong>meaning supported by the best available evidence. </li>
                <li><strong>ANC should be multidisciplinary:  involving contribution from health professionals such as 
                      midwives, obstetricians, maternal-fetal medicine subspecialists, nurses, health officers, 
                      etc.</strong></li>
                <li> <strong>ANC should be holistic</strong> and concerned with intellectual, emotional, social, and cultural needs 
                      of women, their babies, and families and not only with their biological care. </li>
                <li> ANC should respect the <strong>privacy, dignity, and confidentiality</strong> of women. </li>
                <li> <strong>ANC providers</strong> should be <strong>motivated, competent, and compassionate.</strong>  </li>
                <li>Women with special needs require care in addition to the core components of basic care.</li>
            </ol>
      <div class="container2">
    <h2>8 ANC Visits Schedule</h2>
    <table>
      <thead>
        <tr>
          <th>Visit #</th>
          <th>Gestational Age at Contact in Weeks</th>
          <th>Next Appointment</th>
        </tr>
      </thead>
      <tbody>
        <tr class="trimester-row"><td colspan="3">First Trimester</td></tr>
        <tr>
          <td>1</td>
          <td>upto 12</td>
          <td>After 8 weeks</td>
        </tr>
        <tr class="trimester-row"><td colspan="3">Second Trimester</td></tr>
        <tr>
          <td>2</td>
          <td>20</td>
          <td>After 6 weeks</td>
        </tr>
        <tr>
          <td>3</td>
          <td>26</td>
          <td>After 4 weeks</td>
        </tr>
        <tr class="trimester-row"><td colspan="3">Third Trimester</td></tr>
        <tr>
          <td>4</td>
          <td>30</td>
          <td>After 4 weeks</td>
        </tr>
        <tr>
          <td>5</td>
          <td>34</td>
          <td>After 4 weeks</td>
        </tr>
        <tr>
          <td>6</td>
          <td>36</td>
          <td>After 2 weeks</td>
        </tr>
        <tr>
          <td>7</td>
          <td>38</td>
          <td>After 2 weeks</td>
        </tr>
        <tr>
          <td>8</td>
          <td>40</td>
          <td></td>
        </tr>
      </tbody>
    </table>

    <div class="footnote">
      <strong>Note:</strong> Schedule may vary depending on maternal and fetal conditions. Early initiation of ANC during the first trimester is critical. This table reflects the WHO 8-contact model.
    </div>
    </div>

    <h2>High-Risk Conditions During Pregnancy</h2>

  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th>Existing Conditions</th>
          <th>Newly Developed Conditions</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <ul>
              <li>Age &lt;19 and &gt;35 years</li>
              <li>Elderly primigravida</li>
              <li>Short stature</li>
              <li>Overweight/obese (BMI &gt;25) or underweight (BMI &lt;18.5)</li>
              <li>Severe physical deformity/disability</li>
              <li>Multiple pregnancy</li>
              <li>History of 3+ abortions or 1+ stillbirths</li>
              <li>Previous birth weight &lt;2500g or &gt;4000g</li>
              <li>Previous complications (e.g., MRP, malpresentation, post-term, preeclampsia)</li>
              <li>Rh-sensitized mother</li>
              <li>Anemia, chronic diseases (DM, renal, cardiac, hypertension)</li>
              <li>Psychiatric illness</li>
              <li>Unplanned/unwanted pregnancy</li>
              <li>High HIV viral load, hepatitis, syphilis, TB, malaria</li>
              <li>Imprisoned pregnant women</li>
              <li>Homeless pregnant women</li>
              <li>On chronic treatment for certain diseases</li>
            </ul>
          </td>
          <td>
            <ul>
              <li>Threatened abortion</li>
              <li>Exposure to teratogenic drugs/chemicals/radiation</li>
              <li>Pregnancy after sexual assault</li>
              <li>Multiple pregnancy</li>
              <li>Antepartum hemorrhage</li>
              <li>New onset or superimposed hypertension</li>
              <li>Oligohydramnios or polyhydramnios</li>
              <li>Fetal growth restriction / Lack of uterine growth</li>
              <li>Large for date uterus</li>
              <li>Anemia</li>
              <li>Rh-sensitized mother</li>
              <li>Systemic infection</li>
              <li>Acute pyelonephritis</li>
              <li>Recurrent lower UTI</li>
              <li>Bacterial vaginosis</li>
              <li>Gestational diabetes mellitus</li>
              <li>Preterm labor</li>
              <li>Post-term pregnancy</li>
              <li>Abnormal presentation/lie</li>
              <li>Prelabor rupture of fetal membranes</li>
              <li>Chorioamnionitis</li>
              <li>Short cervix</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
      </p><br><br>`,
      "3.1.1": `<h2>3.1.1 <strong>Counseling and health promotion: </strong> </h2> <p> 

<h2>Major Counseling and Health Promotion Areas During ANC</h2>

  <div class="container3">
    <div class="box">
      <h3>1. Counseling on Lifestyle Modification</h3>
      <p>Counseling during ANC involves a two-way confidential communication process to help pregnant women examine their personal issues, make decisions, and plan actions. When they come to a health facility for the first time, many are confused by myths about pregnancy and delivery or past negative experiences. Providers should counsel on lifestyle modifications such as diet, rest, physical activity, avoiding alcohol and tobacco, and stress management throughout pregnancy.</p>
    <img src="/LifeStyle.jpg" alt="Logo" class="picture3"/>
     
    </div>

    <div class="box">
      <h3>2. Counseling on Danger Signs & Symptoms</h3>
      <p>Some women may already have complications or anxiety from previous pregnancies. Counseling should include danger signs such as severe headache, vaginal bleeding, blurred vision, or reduced fetal movement. Encouraging women to ask questions helps them clarify confusion. Counseling should be tailored to the gestational age but repeated throughout pregnancy.</p>
    <img src="/Danger.jpg" alt="Logo" class="picture3"/>
       
    </div>

    <div class="box">
      <h3>3. Birth Preparedness & Complication Readiness</h3>
      <p>Providers should engage women and their partners in preparing for birth and potential emergencies. This includes identifying a delivery site, transportation, blood donors, and a support system. Counseling should include discussion of major problems, generating solutions, and planning for regular ANC visits and emergencies to make ANC impactful and responsive.</p>
    <img src="/Preparedness.avif" alt="Logo" class="picture3"/>
       
      </div>
  </div>

</p>`,
    },
    am: {
      "1.1": `<h2>1.1 መግቢያ</h2>
      <img src="/picture7.jpg" alt="Logo" class="picture1"/>   
      <p>የእናቶች ጤና በእርግዝና, በወሊድ እና በድህረ ወሊድ ጊዜ የሴቶች ጤናን ያመለክታል. 
            እያንዳንዱ ደረጃ አዎንታዊ ተሞክሮ መሆን አለበት, ይህም ሴቶች እና ልጆቻቸው ለጤና እና ለደህንነት ሙሉ አቅማቸው እንዲደርሱ ማድረግ. 
            ምንም እንኳን ባለፉት ሁለት አስርት ዓመታት ውስጥ ጠቃሚ መሻሻል ቢደረግም በ2020 ወደ 287 000 የሚጠጉ ሴቶች በእርግዝና እና በወሊድ ወቅት ሞተዋል ። ይህ ቁጥር ተቀባይነት የሌለው ከፍተኛ ነው።
            በጣም የተለመዱት የእናቶች ጉዳት እና ሞት መንስኤዎች ከመጠን በላይ የደም መፍሰስ ፣ ኢንፌክሽን ፣ የደም ግፊት ፣ ጤናማ ያልሆነ ፅንስ ማስወረድ እና የጉልበት ሥራ እንዲሁም እንደ የደም ማነስ ፣ ወባ እና የልብ ህመም ያሉ ቀጥተኛ ያልሆኑ ምክንያቶች ናቸው። 
            አብዛኛው የእናቶች ሞት መከላከል የሚቻለው ደጋፊ አካባቢ በመስራት በሰለጠነ የጤና ባለሙያ ወቅታዊ አያያዝ ነው።</p>`,
      
      "1.2": `<h2>1.2 ባለድርሻ አካል</h2><p>የጤና ባለሞያቆች፣ በመውለጃ ዕድሜ ላይ ያሉ ሴቶች፣ አጋሮች፣ ቤተሰቦቻቸው።</p>`,
      "1.3": `<h2>1.3 አላማው</h2><p>በሥነ ተዋልዶ እና በእናቶች ጤና ቀጣይነት ላይ ደንበኞችን በማስረጃ ላይ የተመሰረተ ደንበኛን ያማከለ መረጃን ለመስጠት።</p>`,
      "1.4": `<h2>1.4 የዝግጅት ሂድት</h2><p>በአለም የጤና ድርጅት(WHO) መመሪያ ፣ የGRADE ስርዓት እና የሜታ-አናሊሲስ/ትንተና መረጃ ላይ የተመሰረተ።</p>`,
      
      "2.1": `<h2>2.1 የቅድመ እርግዝና እንክብካቤ </h2>
      <img src="/picture8.avif" alt="Logo" class="picture1"/>
      <p>የቅድመ እርግዝና እንክብካቤ ማለት ከእርግዝና በፊት የሚደረጉ የተለያዩ ምርመራና ህክምናዎችን የሚያካትት ሲሆን፣ 
      በዋናነት በመዉለጃ እድሜ ክልል ዉስጥ ያሉ ሴቶች እና ባለትዳሮች ጤንነትን ለማበልጸግ፣ እንዲሁም የእርግዝና እና የልጆች ጤናን  ለማሻሻል ያለመ ነው።
      <ul><strong>የጉርምስና ዕድሜ </strong> ማለት ተፈጥሯዊ የሆነ የቅድመ-እርግዝና የህይዎት ምእራፍ ነው።
          <li>በጉርምስና፣ ጾታዊ ባህሪያት ከመጀመራቸው በተጨማሪይ የተለያዩ ለጤና ችግር አጋላጭ የሆኑ፡ ተላላፊ ካልሆኑ በሽታዎች፣ አደንዛዥ እጽ ከመጠቀም፣ ከአደጋዎች፣ ወዘተ  ጋር ተያያዥነት ያላችውም ባህሪያት የሚጀምሩበትና እንዲሁም ለእድሜ ልክ ጠባሳ  የሚዳርጉ ሁኔታዎች ሊያጋጥሟቸው ይችላል። 
          <li>ይሄኛው የሕይዎት ማእራፍ ጥሩ የሆኑ ባህሪያትን በማሳደግ  ጤናማ የጉርምስ፣ ያዋቂነትና የበኋላ ህይወት  እንዲኖራቸው የላቀ እድል የሚሰጥ ነው።</li>
          <li>በመጀሪያ ደረጃ  የጤና አገልግሎት መስጫ መእከላት ጥናትን መሰረት ያደረገ ምርመራና ሕክምና እንዳንድ ፓኬጅ  በጉርምስና ወቅት  ይሰጣል(ጤናማ ለሆነ ወደ አዋቂነት ምእራ መሸጋገሪያ )፣ በቅድመ እርግዝና/ክእርግዝናና በእርግዝና እንክብካቤ ወቅት እድሜያቸዉን ባማከለ መልኩ ይሰጣል። </li>
          <li>በተጨማሪም ለቅድመ እርግዝና የሚስሰጠውን የጤና አገልግሎት ፓኬጅ ይዘት ለመመዘን የተደራጀ የምሁራን ቡድን ባለም  አቀፍ ደረጃ ያለዉን ሁኔታ አጥንቶ እንክብካቤው አስፈኣጊ መሆኑን አረጋግጧል።</ul></p>`, 
      "2.2": `<h2>2.2 መልእክት ለተገልጋዮች</h2><p><strong>በቅደመ እርግዝና እንክብካቤ</strong> ላይ ለተገልጋዮች ቁልፍ መልእክተ መሆን ያለበት  ከእርግዝና በላይ ለጤናቸው ቅድሚያ መስጠት የእናትየዉንና የእርግዝናውን ዉጤት  በላቀ ደረጃ የተሻለ ያደርጋል።
        <ul>  
          <li><strong>ጤናማ የህይወት ዝይቤ መከተል፥</strong>ተገልጋዮች ጤናማ የሆነ አማጋገብ፣ ያካል ብቃት እንቅስቃሴና አግባብ ያለው ክብደት እንዲኖራቸው ማበረታት።</li>
          <li><strong>ጎጂ የሆኑ ነገሮችን ማቆም፥</strong>ተገልጋዮች  ሲጃራ ከማጨስ፣ አልኮል ከመጠጣትና አደንዛዥ ዕጽ ከመጠቀም እንዲታቀቡ መምከር።</li>
          <br><br><img src="/picture10.avif" alt="Logo" class="picture1"/>
          <li><strong>የስነምግብ ምክር፥</strong>ጠቃሚ በሆኑ እንደ ፎሊክ አሲዲ  ባሉ ንጥረ ነገር ላይ  ምክር መስጥት ጽንሱ ላይ ከሚከሰት የጀርባ አጥንት ክፍተት መከላክል ይቻላላ።</li>
           <br><br><img src="/picture13.avif" alt="Logo" class="picture1"/>
          <li><strong>የቆየ የጤና ችግርን ማከም፥</strong>ከተገልጋዮች/ታካሚዎች ጋር በመመካከር ቋሚ ወይም ተከታታይ  እንደ ስኳር፣  የደም ግፊት ወይም ታይሮይድ ችግር ካለ እርግዝናን ስለሚጎዳ  በቅድሚያ በቂ ህክምና ማድረግ። </li>
          <li><strong>የባህሪ ችግሮችን መዳሰስ፥</strong>የሚያስጨንኩ ነገሮች፣ አደንዛዥ ዕጾች፣ አልኮልና ሌሎች የባህሪ ችግሮችም ካሉ ጤናንና እርግዝናን እንደሚጎዱ ከተገልጋይ ጋር መወያየት።</li>
          <li><strong>ተላላፊ በሽታዎችን መመርመርና ማከም፥</strong>ስለ አባለዛር በሽታዎችና ሌሎች ተላላፊ ስለሆኑና እርግዝናን ሊጎዱ ስለመችሉ  በሽታዎች መረጃ መስጠትና ምርመራ ማድረግ።</li>
          <li><strong>ቋሚ የሆነ የጤና ምርመራ ማድረግ፥</strong>ተገልጋዮች ቋሚ የሆነ የጤና ምርመራ እስኬጁል  እንዲያደርጉ በማበረታታት ማንኛውም የጤና እክል ሲገኝ ከእርግዝና  በፊት ማከም። </li>
          <li><strong>የቤተሰብ እቅድ</strong>ስለቤተሰብ እቅድ አማራጭችና አቅርቦት ላይ መወያየት። </li>
          <li><strong>ቀደም ብሎ የጤና እንክብካቤ መሻት፥</strong>ቀአም ብሎ እርግዝና እንደ ተከሰተ የቅድመ ወሊድ ክትትል መጀመር ለጤናማ እርግዝና የጎላ ጠቀሜታ እንዳለው ትኩረት እንዲሰጡት ማድረግ።  </li>
          <li><strong>የአዕምሮ  ጤና</strong>ማንኛውም የአዕምሮ ጤና ችግር ካለ እናትየዉንና በማደግ ላይ ያለዉን ጽንስ ስለሚጎዳ  አስቅድሞ ለመለየት ዳሰሳ ማድረግ</li>
        <div class="textbox">
         <strong>ማስታወሻ፡</strong> በእነዚህ ቁልፍ ኃሳቦች ላይ በማተኮር ተገልጋዮች/ደንበኞች አጠቃላይ ጤንነታቸውን ማሻሻል እና ለጤናማ እርግዝና መዘጋጀት ይችላሉ። 
            በተጨማሪ ለራሳቸው እና ለልጆቻቸው የተሻለ ውጤት ማምጣት ያስችላቸዋል።<br><br>
        <img src="/picture6.avif" alt="Logo" class="picture2"/> <img src="/picture5.png" alt="Logo" class="picture2"/>   <img src="/picture1.jpg" alt="Logo" class="picture2"/> <img src="/picture2.jpg" alt="Logo" class="picture2"/> <img src="/picture3.jpg" alt="Logo" class="picture2"/> 
        </div>
          </ul>
          </p>`,
        "3.1": `<h2>3.1 <strong>የቅድመ ወሊድ ክትትል</strong>: </h2> <p>የቅድመ ወሊድ እንክብካቤ ቁልፍ መርሆዎች፡ የቅድመ ወሊድ እንክብካቤ (ኤኤንሲ) ለነፍሰ ጡር ሴቶች ከወሊድ በፊት የሚሰጥ ተከትትይ የጤና አገልግሎት እንክብካቤ ነው።
            <ol>
                <li><strong>አዲሱን የስምንት ጊዜ ጉብኝት የቅድመ ወሊድ ክትትል ሞዴል መተግበር፡ </strong> የቅድመ ወሊድ አገልግሎቶች ከእርግዝና ጋር የተገናኙ ችግሮች ላላጋጠሟቸው ነፍሰ ጡር እናቶች በሙሉ በተቀመጡት የክትትል መርሃ ግብሮች ላይ ቀርበው የሚሰጣቸው አግልግሎት ነው።</li>
                <li><strong>የቅድመ ወኢድ እንክብካቤ ሴትን ያማከለ መሆን አለበት፥ </strong>ሴትን ያማከለ እንክብካቤ የእያንዳንዷን ሴት ማህበራዊ፣ ስሜታዊ፣ አካላዊ፣ ስነ-ልቦናዊ፣ መንፈሳዊ እና ባህላዊ ፍላጎቶች አዉቆ በማስተናገድ ሁሉን አቀፍ አቀራረብን የሚያበረታታ የእናቶች እንክብካቤ የሚገልጽ ቃል ነው። ሴትን ያማከለ እንክብካቤ በሴቷ ልዩ ፍላጎቶች, ተስፋዎች እና ምኞቶች ላይ ማተኮር አለበት; ከመምረጥ፣ ከመቆጣጠር እና ከእንክብካቤው ቀጣይነት አንጻር የራስን ዕድል በራስ የመወሰን መብቷን ያገናዘበ ነው።</li>
                <li><strong>ደሜዲካላይዝድ የቅድመ ወሊድ እንክብካቤ፥ </strong> ለመደበኛ/ለጤናማ እርግዝና እና ለወሊድ የሚደረግ እንክብካቤ ከልክ ያለፈ የሕክምና  አገልግሎት ከመስጠት መራቅ አለበት፣ ይህም ማለት አስፈላጊው እንክብካቤ በትንሹ አስፈላጊው ምርመራና  ሕክምና በተቻለ መጠን ብዙ ቴክኖሎጂ ከመጠቀም እና አላስፈላጊ ችግር ላለመፍጠር ጥንቃቄ ያስፈልጋል ።</li>
                <li><strong>የቅድመ ወሊድ ክትትል ቀልጣፋ እና ወቅታዊ እንክብካቤ መስጠት አለበት፥ </strong> ለሁሉም ነብሰ ጡር ሴቶች።</li>
                <li><strong>የቅድመ ወሊድ ክትትል  በማስረጃ ላይ የተመረኮዘ መሆን አለበት፥ </strong>ይህ ማለት በምርጥ ማስረጃ የተደገፈ ነው።</li>
                <li><strong>የቅድመ ወሊድ ክትትል  የተለያየ ባለሞ ያካተት መሆን አለበት፥ </strong>ከጤና ባለሙያዎች እንደ አዋላጆች፣ የጽንስና ሀኪሞች፣ የእናቶች እና የፅንስ ህክምና ልዩ ባለሙያ፣ ነርሶች፣ የጤና ኦፊሰሮች ወዘተ </li>
                <li><strong>የቅድመ ወሊድ ክትትል  ሁለን አቀፍ፥ </strong> እና የሴቶች፣ ህፃናቶቻቸው እና ቤተሰቦቻቸው አእምሮአዊ፣ ስሜታዊ፣ ማህበራዊ እና ባህላዊ ፍላጎቶችንም ያማከለ እንጂ ባዮሎጂካዊ እንክብካቤን ብቻ  መሆን የለበትም።</li>
                <li>የቅድመ ወሊድ ክትትል  የሴቶችን <strong>ግላዊነት፣ ክብር እና ሚስጥራዊነት</strong> ማክበር አለበት።</li>
                <li>የቅድመ ወሊድ ክትትል  አገልግሎት <strong>ሰጪዎች ተነሳሽ፣ ብቁ እና ሩህሩህ </strong>መሆን አለባቸው</li>
                <li>ልዩ ፍላጎት ያላቸው ሴቶች ከመሠረታዊ እንክብካቤ ዋና ክፍሎች በተጨማሪ እንክብካቤ ያስፈልጋቸዋል</li>

            </ol>

            <div class="container2">
    <h2>8 የቅድመ ወሊድ ክትትል እስኬጁል</h2>
    <table>
      <thead>
        <tr>
          <th>Visit #</th>
          <th>በጉብኝቱ ወቅት የእርግዝናው እድሜ በሳምንታት</th>
          <th>የሚቀጥለው ቀጠሮ</th>
        </tr>
      </thead>
      <tbody>
        <tr class="trimester-row"><td colspan="3">የመጀመሪያዎቹ ሦሥት ወራት(First Trimester)</td></tr>
        <tr>
          <td>1</td>
          <td>እስከ 12</td>
          <td>ከ 8 ሳምንት በኋላ</td>
        </tr>
        <tr class="trimester-row"><td colspan="3">ሁለተኛዎቹ ሦሥት ወራት(Second Trimester)</td></tr>
        <tr>
          <td>2</td>
          <td>20</td>
          <td>ከ 6 ሳምንት በኋላ</td>
        </tr>
        <tr>
          <td>3</td>
          <td>26</td>
          <td>ከ 4 ሳምንት በኋላ</td>
        </tr>
        <tr class="trimester-row"><td colspan="3">የመጨረሻዎቱ ሦሥት ወራት(Third Trimester)</td></tr>
        <tr>
          <td>4</td>
          <td>30</td>
          <td>ከ 4 በኋላ</td>
        </tr>
        <tr>
          <td>5</td>
          <td>34</td>
          <td>ከ 4 ሳምንት በኋላ</td>
        </tr>
        <tr>
          <td>6</td>
          <td>36</td>
          <td>ከ 2 ሳምንት በኋላ</td>
        </tr>
        <tr>
          <td>7</td>
          <td>38</td>
          <td>ከ 2 በኋላ</td>
        </tr>
        <tr>
          <td>8</td>
          <td>40</td>
          <td></td>
        </tr>
      </tbody>
    </table>

    <div class="footnote">
      <strong>ማስታወሻ:</strong> እስኬጁሉ/መረኃግብሩ እንደ እናትየውና የጽንሱ ሁኔታ ሊለያይ ይችላል. ቀደም ብሎ በመጀመሪያዎቹ ሦሥት ወራት ክትትል መጀመር ወሳኝ ነው። ይህ ሰንጠረዥ የአለም ጤና ድርጅት (WHO) 8-ጉብኝት ሞዴል የሚያሳይ ነው።
    </div>
    </div>

    <h2> በእርግዝና ወቅት ከባድ ወይም አደገኛ ችግሮች</h2>

  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th>ነባር ሁኔታዎች</th>
          <th>አዲስ ያጋጠሙ ችግሮች</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <ul>
              <li>እድሜ ከ19 ዓመት በታችና ከ35 ዓመት በላይ መሆን</li>
              <li>የመጀመሪያ እርግዝና እድሜ ከገፋ በኋላ ሲሆን</li>
              <li>አጭር ቁመት</li>
              <li>ዉፍረት (BMI >=25) ወይም ዝቅተኛ ክብደት (BMI < 18.5)</li>
              <li>ከፍተኛ ያካል ጉዳት</li>
              <li>መንታ ማርገዝ</li>
              <li>ከ3 ብላይ የጽንስ መዉረድ  ወይም ከአንድ በላይ ሞቶ የተወለደ ከነበረ</li>
              <li>ካሁን በፊት ከ < 2500g ወይም ከ > 4000g ልጅ መውለድ</li>
              <li>ካሁን በፊት ያጋየሙ ችግሮች (ምሳሌ፥ MRP, malpresentation, post-term, preeclampsia)</li>
              <li>የሾተላይ ችግር</li>
              <li>የደም ማነስ፣ ተከታታይ ህመሞች (ስኳር፣ የኩላሊት፣ የልብ፣ የደም ግፊት)</li>
              <li>የአዕምሮ ህመም</li>
              <li>ያልታቀደ/ያልተፈለገ እርግዝና</li>
              <li>ከፍተኛ የኤች አይ ቪ ቫይረስ መጠን, የጉበት ቫይረስ, ቂጥኝ, ቲቢ, ወባ</li>
              <li>የታሰረች ነብሰጡር እናት</li>
              <li>ቤት አልባ ነብሰ ጡር እናት</li>
              <li>ለተከታታይ ህመም ሕክምና ላይ ከሆኑ</li>
            </ul>
          </td>
          <td>
            <ul>
              <li>የደም ምፍሰስ/የዉርጃ ስጋት</li>
              <li>ካንሰር አምጪ ለሆኑ መድኃኒቶች/ኬሚካሎች/ጨረር መጋለጥ</li>
              <li>በመደፈር የተከሰተ እርግዝና</li>
              <li>መንታ እርግዝና</li>
              <li>ከ 28ኛው ሳምንት በኋላ ከማህጸን ደም መፍሰስ</li>
              <li>አዲስ የጀመረ ወይም የነበረ የደም ግፊት</li>
              <li>የእንሽርት ዉሃ ማነስ ወይም መብዛት</li>
              <li>የጽንስ እድገት ዉስንነት(IUGR)</li>
              <li>ለእድሜው ትልቅ ማህጸን</li>
              <li>የደም ማንስ</li>
              <li>የሾተላይ ችግር</li>
              <li>በሰዉነት የተሰራጨ ኢንፌክሽን</li>
              <li>የኩላሊት ኢንፌክሽን</li>
              <li>ተደጋጋሚ የሽንት ፊኛ ኢንፌክሽን</li>
              <li>ባክቴሪያል ቫጊኖሲስ</li>
              <li>የእርግዝና ስኳር ሕመም</li>
              <li>ከጊዜው ቀድሞ ምጥ መምጣት</li>
              <li>ከጊዜው ያለፈ እርግዝና</li>
              <li>ትክክል ያልሆነ አመጣጥ/አቀማመጥ</li>
              <li>ከምጥ በፊት የእንሽርት ዉሃ መፍሰስ</li>
              <li>የማህጸኒንፌክሽን(ኮሪዎአሚኒዏይትስ)</li>
              <li>አጭር የማህጸን ጫፍ</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
      </p><br><br>
        </p>`,
        
        "3.1.1": `<h2><strong>ምክርና ጤና ማበልጸግ፥ </strong></h2> <p>
        <h2>በቅድማ ወሊድ እንክብካቤ ወቅት ዋና የምክርና የጤና ማበልጸግ የሚያተኩርባቸው</h2>

  <div class="container3">
    <div class="box">
      <h3>1. ስለ የህይውት ዘይቤ ለውጥ ምክር መለገስ</h3>
      <p>ነፍሰ ጡር ሴቶች የግል ጉዳዮቻቸውን እንዲመረምሩ፣ ውሳኔ እንዲወስኑ እና መፍቲሄዎችን እንዲያቅዱ ለመርዳት በቅድመ ወሊድ እንክብካቤ ወቅት መመካከር ሁለተዮሽ ሚስጥራዊ ንግግርን/ዉይይትን ያካትታል። ለመጀመሪያ ጊዜ ወደ ጤና ተቋም ሲመጡ ብዙዎች ስለ እርግዝና እና መውለድ በሚነገሩ አፈ ታሪኮች ወይም ያለፉ አሉታዊ ተሞክሮዎች ግራ ይጋባሉ። አገልግሎት ሰጪዎች እንደ አመጋገብ፣ እረፍት፣ የአካል ብቃት እንቅስቃሴ፣ ከአልኮል እና ትምባሆ ስለመራቅ እና በእርግዝና ጊዜ  ጭንቀትን መቆጣጠር በመሳሰሉ የአኗኗር ዘይቤዎች ላይ መምከር አለባቸው።</p>
    <img src="/LifeStyle.jpg" alt="Logo" class="picture3"/>
     
    </div>

    <div class="box">
      <h3>2. ስለ አደገኛ የእርግዝና ምልክቶች ምክር መስጠት</h3>
      <p>አንዳንድ ሴቶች ቀደም ባሉት እርግዝናዎች ምክንያት ውስብስብ ችግሮች ወይም ጭንቀት ሊኖራቸው ይችላል. ስለዚህ ምክክሩ  እንደ ከባድ ራስ ምታት፣ ከማህጸን ደም መፍሰስ፣ የዓይን ብዥታ ወይም የፅንስ እንቅስቃሴ መቀነስ ያሉ አደገኛ ምልክቶችን ማካተት አለበት። ሴቶች ጥያቄዎችን እንዲጠይቁ ማበረታታት ግራ መጋባትን ግልጽ ለማድረግ ይረዳል. ምክክር ከእርግዝና እድሜ ጋር የተጣጣመ መሆን አለበት ነገር ግን በእርግዝናው ቆይታ ልክ ይደጋገማል።</p>
    <img src="/Danger.jpg" alt="Logo" class="picture3"/>
       
    </div>

    <div class="box">
      <h3>3. ለመውለድ መዘጋጀትና በወሊድ ወቅት ለሚፈጠሩ ችግሮች ዝግጁ መሆን</h3>
      <p>አገልግሎት ሰጪዎች እናቶችን እና አጋሮቻቸውን ለወሊድ እና ለአደጋ ሊያጋልጡ በሚችሉ የጤና ችግሮች  ላይ ለማዘጋጀት ማሳተፍ አለባቸው። ይህም የመላኪያ ቦታን/የመውለጃ ቦታን፣ መጓጓዣን፣ ደም ለጋሾችን እና የድጋፍ ስርዓትን መለየትን ይጨምራል። ምክሩ የሚያካትተው  በዋና ዋና ችግሮች ላይ መወያየት፣ መፍትሄዎችን መፍጠር እና ለመደበኛ የቅድመ ወሊድ  ጉብኝቶች እና ለድንገተኛ አደጋዎች በማቀድ ክትትሉ ተፅእኖ ያለው እና ምላሽ ሰጪ እንዲሆን ያስችላል።</p>
    <img src="/Preparedness.avif" alt="Logo" class="picture3"/>
       
      </div>
  </div>
        </p>`,

    },
    om: {
    "1.1": `<h2>1.1 Seensa</h2>
    <img src="/picture7.jpg" alt="Logo" class="picture1"/>   
    <p>Fayyaa haadholii jechuun fayyaa dubartootaa yeroo ulfaa, da’umsaa fi yeroo da’umsa boodaa jechuudha. 
            Sadarkaan tokkoon tokkoon isaa muuxannoo gaarii ta’uu qaba, dubartoonni fi daa’imman isaanii fayyaa fi nageenya isaaniif dandeettii isaanii guutuu akka ga’an mirkaneessuu qaba. 
            Waggoota kurnan lamaan darban keessatti guddinni guddaan kan argame ta’us, bara 2020tti dubartoonni gara 287 000 ta’an yeroo ulfaa fi da’umsaa booda du’aniiru.Lakkoofsi kun fudhatama hin qabne ol’aanaadha.
            Sababoonni kallattiin miidhamuu fi du’a haadholii baay’inaan mul’atan dhiiga garmalee dhabuu, infekshinii, dhiibbaa dhiigaa, ulfa baasuu nageenya hin qabne, fi da’umsa danqamuu, akkasumas sababoota al-kallatti kanneen akka hir’ina dhiigaa, busaa fi dhukkuba onnee dha. 
            Duuti haadholii irra caalaan isaa ogeessa fayyaa ogummaa qabu naannoo deggersa qabu keessatti hojjechuun yeroon bulfamuun ittifamuu danda’a. </p>`,

    "1.2": `<h2>1.2 Qooda fudhattoota</h2><p>Ogeessota fayyaa, dubartoota umuriin isaanii gaa'ila ga’e, abbaa manaa, maati</p>`,
    "1.3": `<h2>1.3 Kaayyoo</h2><p>Maamiltoota odeeffannoo ragaa irratti hundaa’e, maamila giddugaleessa godhate walitti fufiinsa fayyaa walhormaataa fi haadholii hunda keessatti humneessuu.</p>`,
    "1.4": `<h2>1.4 Adeemsa qoophaa'ina</h2><p>Istaandardii qophii qajeelfama WHO, sirna GRADE, fi daataa xiinxala meetaa irratti hundaa’uun.</p>`,
    
    "2.1": `<h2>2.1 Kunuunsa Ulfaawuun dura</h2>
    <img src="/picture8.avif" alt="Logo" class="picture1"/>
    <p>Kunuunsi ulfaawwuun duraa gidduu-galummaa ulfaawwuun duraa kennamuu fayyaa fi 
      nageenya dubartootaa akkasumas bu’aa ulfaa fi fayyaa daa’immanii fooyyessuuf kana gargaaruudha.
      <ul>
        <li><strong>Dargaggummaa</strong>Dargaggummaan taate uumamaa marsaa ulfaawwuun duraafi itti fufiinsa adeemsa jireenyaa ti.</li>
        <li>Yeroo dargaggummaatti, amala saalqunnamtii jalqabuu malees, amala balaa fayyaa hedduu kan dhukkuboota daddarboo hin taane, fayyadama wantootaa, miidhaa fi kkf wajjin walqabatanis akka jalqabaman fi dhiibbaa umurii guutuu qabaachuu akka danda’an hubatameera.Marsaan jireenya dhala namaa kun amala fayya qabeessa fudhachuu guddisuuf carraa gaarii ta’e ni kenna, yeroo dargaggummaa, ga’eessotaa fi booda fayyaa mirkaneessuuf jireenya.</li> 
        <li> Giddu-galli ragaa irratti hundaa’e bakka kunuunsa fayyaa sadarkaa duraa keessatti yeroo dargaggummaa (gara ga’eessotaatti ce’umsa fayya qabeessaaf), kunuunsa ulfaawwuun duraa fi ulfa gidduutti akka paakeejiitti kennamuu kan danda’u yoo ta’u, dargaggootaaf haala umurii isaanii wajjin walsimuun kennamuu danda’a.</li> 
        <li> Mul’ata addunyaa fi naannoo guddachaa jiru gamaaggamuuf mariin ogeeyyii naannoo qophaa’eera kunuunsa ulfaawwuun duraa, akkasumas qabiyyee tajaajila kunuunsa ulfaawwuun duraa, karaa paakeejii kunuunsa "ce'umsa fayya qabeessa dargaggootaaf" fi "ulfaawwuun duraa"tiin kennamu irratti mari'achuuf.</li>
        <li> Gabaasni kun adeemsaafi yaada marii ogeeyyii Naannoo irraa argame, akkasumas beekumsa duubbee kunuunsa ulfa duraa irratti argamu dhiyeessa</li>
        </ul>
      </p>`,
    "2.2": `<h2>2.2 Ergaa maamiltootaaf</h2><p>Ergaan ijoo maamiltootaaf kunuunsa ulfaawwun duraa irratti kennamu ulfaawwun duraa fayyaa isaaniif dursa kennuudha, kunis bu’aa haadha fi daa’imaaf baay’ee fooyyessuu danda’a.</strong>
    </ul>
      <li><strong>Kun kanneen armaan gadii of keessatti qabataa:</strong>
        <li><strong>Jireenya fayya qabeessa:</strong> Maamiltoonni nyaata fayya qabeessa akka fudhatan, yeroo hunda sochii qaamaa akka godhan, akkasumas ulfaatina qaamaa fayya qabeessa akka qabaatan jajjabeessuu.
        <li><strong>Wantoota miidhaa geessisan dhiisuu:</strong> Tamboo xuuxuu, alkoolii dhuguu fi qoricha bashannanaaf akka hin fayyadamne gorsaa, sababiin isaas kunniin dhala fi guddina daa’imaa irratti dhiibbaa hamaa geessisuu danda’u.<br><br> 
        <img src="/picture10.avif" alt="Logo" class="picture1"/> 
        <li><strong>Gorsa soorataa:</strong> Fooliik asiidii dabalatee soorata barbaachisoo ta’an irratti qajeelfama kennuu, kunis mudaa niwuroo tuubii ittisuuf murteessaadha.<br> 
        <img src="/picture13.avif" alt="Logo" class="picture1"/><br><br>
        <li><strong>Haala yeroo dheeraa bulchuu:</strong> Haala fayyaa jiru kamiyyuu kan akka dhukkuba sukkaaraa, dhiibbaa dhiigaa, ykn dhimma taayirooyidii bulchuuf maamiltoota waliin hojjechuu, kunis ulfa irratti dhiibbaa uumuu waan danda’uuf. 
        <li><strong>Dhimmoota amala furuu:</strong>Dhiphina, fayyadama wantootaa, fi sababoota amala biroo bu’aa fayyaa fi ulfaa irratti dhiibbaa uumuu danda’an irratti mari’adhaa. 
        <li><strong>Dhukkuboota daddarboo sakatta’uu fi bulchuu:</strong>Infeekshiniiwwan saalqunnamtiin daddarban fi dhukkuboota daddarboo biroo yeroo ulfaa daddarbuu danda’an odeeffannoo fi sakatta’iinsa kennuu. 
        <li><strong>Madaallii fayyaa yeroo yeroon:</strong> Maamiltoonni fayyaa waliigalaa isaanii hordofuu fi yaaddoo ulfa dura jiran kamiyyuu furuuf qorannoo fayyaa yeroo yeroon akka saganteessan jajjabeessuu. 
        <li><strong>Karoora maatii:</strong> Filannoo karoora maatii irratti mari’achuu fi qaqqabummaa to’annoo da’umsaa deeggaru.
        <li><strong>Kunuunsa dafanii argachuu:</strong> Ulfa fayya qabeessa ta’eef kunuunsa dahumsa duraa dafanii barbaaduun barbaachisaa ta’uu isaa cimsuu. 
        <li><strong>Fayyaa sammuu:</strong> Yaaddoo fayyaa sammuu ykn dhiphina kamiyyuu furuu, sababiin isaas isaan kun haadha fi daa’ima guddachaa jiru irratti dhiibbaa uumuu danda’u. 
        <div class="textbox">
            <strong>Hub:</strong> Maamiltoonni naannoowwan ijoo kana irratti xiyyeeffachuudhaan fayyaa waliigalaa isaanii fooyyessuu fi ulfa fayya qabeessa ta’eef qophaa’uu danda’u. 
            Dabalataanis ofii isaanii fi daa’imman isaaniif bu’aa fooyya’aa argamsiisu isaan dandeesiisa.<br><br>
       <img src="/picture6.avif" alt="Logo" class="picture2"/> <img src="/picture5.png" alt="Logo" class="picture2"/>   <img src="/picture1.jpg" alt="Logo" class="picture2"/> <img src="/picture2.jpg" alt="Logo" class="picture2"/> <img src="/picture3.jpg" alt="Logo" class="picture2"/> 
        </div>
    </ul>
</p>`,

"3.1":`<h2>3.1 </h2> <p><strong>Dudhaalee Ijoo Kunuunsa Da’umsa Duraa: </strong>Kunuunsi dahumsa duraa (ANC) tajaajila fayyaa dubartoota ulfaa walitti fufiinsa dahumsaa keessatti kennamudha 
        <ol> jechuun ni danda'ama
                <li><strong>Moodeela haaraa ANC sagantaa qunnamtii saddeet hojiirra oolchuu:</strong> Tajaajilli ANC ta’uu qaba 
                   kan kenname karaa sagantaa qunnamtii saddeet dubartoota ulfaa hin qabne hundaaf 
                   rakkoolee ulfaan walqabatan kamiyyuu.</li>
                <li><strong>Kunuunsi ANC dubartii giddugaleessa godhate ta’uu qaba: </strong> kunuunsi dubartii giddugaleessa godhate jecha a 
                      falaasama kunuunsa dahumsaa kan hubannoo fi 
                      tokkoon tokkoon dubartii hawaasummaa, miiraa, qaamaa, xiinsammuu, hafuuraa fi aadaa ilaalchisee kan ilaallatu 
                      fedhii fi waan irraa eegamu. Kunuunsi dubartii giddu galeessa godhate adda addaa dubartii irratti xiyyeeffachuu qaba 
                      fedhii, ejjennoo fi hawwii; mirga hiree murteeffannaa ishee gama 
                      filannoo, to’annoo, fi itti fufiinsa kunuunsaa.</li>
                <li> <strong>ANC qoricha irraa bilisa ta’e: </strong> kunuunsi ulfaa fi da’umsa idilee qoricha irraa bilisa ta’uu qaba fi 
                      avoid over medicalization, jechuunis kunuunsi barbaachisaan kennamuu qaba jechuudha 
                      minimum set of interventions barbaachisaa ta’ee fi teeknooloojii baay’ee osoo hin taane xiqqaa ta’uu 
                      yeroo danda’ametti hojiirra oolchuu, fi gidduu seensaa kilinikaa hin barbaachifne irraa fagaachuu. </li>
                <li><strong>ANC kunuunsa gahumsaa fi yeroon kennuu qaba: </strong> dubartoota ulfaa hundaaf.</li>
                <li><strong>ANC ragaa irratti kan hundaa’e ta’uu qaba: </strong>jechuun ragaa hundarra gaarii ta’een kan deeggaramuudha. </li>
                <li><strong>ANC ogummaa hedduu kan qabu ta’uu qaba: gumaacha ogeessota fayyaa kan akka 
                      deessiftoota, ogeeyyii dahumsaa, ogeeyyii xiqqaa qoricha haadholii fi daa’ima gadameessa keessa jiran, narsoota, ofisaroota fayyaa, . 
                      fi kkf</strong></li>
                <li> <strong>ANCn guutuu ta’uu qaba</strong> fi fedhii sammuu, miiraa, hawaasummaa fi aadaa kan ilaallatu ta’uu qaba 
                      kan dubartootaa, daa’imman isaanii fi maatii isaanii malee kunuunsa baayoloojii isaanii qofaan miti. </li>
                <li> ANCn <strong>iccitii, kabaja, fi iccitii</strong> dubartootaa kabajuu qaba. </li>
                <li> <strong>Dhiyeessitoonni ANC</strong> <strong>kaka’umsa, gahumsa fi gara laafessa ta’uu qabu.</strong> </li>
                <li>Dubartoonni fedhii addaa qaban qaamolee ijoo kunuunsa bu’uuraa irratti dabalataan kunuunsa barbaadu.</li>
            </ol> jechuun ni danda’ama 
            <div class="container2">
    <h2>8 ANC Visits Schedule</h2>
    <table>
      <thead>
        <tr>
          <th>Visit #</th>
          <th>Umurii Ulfaa Yeroo horddoffi {Torbaniin)</th>
          <th>Beellama itti aanu</th>
        </tr>
      </thead>
      <tbody>
        <tr class="trimester-row"><td colspan="3">Ji'oota sadan(First Trimester)</td></tr>
        <tr>
          <td>1</td>
          <td>hanga 12</td>
          <td> torban 8 booda </td>
        </tr>
        <tr class="trimester-row"><td colspan="3">Ji'oota lamaffaa saan(Second Trimester(</td></tr>
        <tr>
          <td>2</td>
          <td>20</td>
          <td>torban 6 booda</td>
        </tr>
        <tr>
          <td>3</td>
          <td>26</td>
          <td>torban 4 booda</td>
        </tr>
        <tr class="trimester-row"><td colspan="3">Ji'oota dhumaa sadan(Third Trimester)</td></tr>
        <tr>
          <td>4</td>
          <td>30</td>
          <td>torban 4 booda</td>
        </tr>
        <tr>
          <td>5</td>
          <td>34</td>
          <td>torban 4 booda</td>
        </tr>
        <tr>
          <td>6</td>
          <td>36</td>
          <td>torban 2 booda</td>
        </tr>
        <tr>
          <td>7</td>
          <td>38</td>
          <td>torban 2 booda</td>
        </tr>
        <tr>
          <td>8</td>
          <td>40</td>
          <td></td>
        </tr>
      </tbody>
    </table>

    <div class="footnote">
      <strong>Hubachiisa:</strong> Sagantaan haala haadha fi daa’imaa irratti hundaa’uun garaagarummaa qabaachuu danda’a. ANC yeroo ji’a sadii jalqabaa keessatti dafanii jalqabuun murteessaadha. Gabatee kun moodeela horddooffi 8 WHO kan mull'isuudha.
    </div>
    </div>

    <h2>Haala Balaa Ol’aanaa Yeroo Ulfaa</h2>

  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th>Haalota/Rakkoolee fayyaa/ Jiran</th>
          <th>Haala/Rakko fayyaa/ Haaraa uumaman</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <ul>
              <li>Umurii &lt;19 fi &gt;waggaa 35</li>
              <li>Primigravida maanguddootaa</li>
              <li>Qaama gabaabaa</li>
              <li>Ulfaatina garmalee/furdina (BMI &gt;25) ykn ulfaatina gadi aanaa (BMI &lt;18.5)</li>
              <li>Qaama qaamaa/hir’ina qaamaa cimaa</li>
              <li>Ulfa dachaa</li>
              <li>Seenaa ulfa baasuu 3+ ykn daa’imman du’an 1+</li>
              <li>Ulfaatina dhala duraa &lt;2500g ykn &gt;4000g</li>
              <li>Rakkoolee kanaan duraa (fkn, MRP, malpresentation, post-term, preeclampsia)</li>
              <li>Haadha Rh-sensitized</li>
              <li>Hir’inni dhiigaa, dhukkuboota yeroo dheeraa (DM, kalee, onnee, dhiibbaa dhiigaa)</li>
              <li>Dhukkuba sammuu</li>
              <li>Ulfa karoora malee/hin barbaadamne</li>
              <li>Fay’ina vaayirasii HIV ol’aanaa, dhukkuba tiruu, sifiilisii, TB, busaa</li>
              <li>Dubartoota ulfaa hidhaman</li>
              <li>Dubartoota ulfaa mana hin qabne</li>
              <li>Yaala yeroo dheeraa dhukkuboota tokko tokkoof</li>
            </ul>
          </td>
          <td>
            <ul>
              <li>Ulfa baasuu sodaachisaa</li>
              <li>Qorichoota/keemikaalota/raadiyaashiniin teratogenic</li>f saaxilamuu
              <li>Ulfa miidhaa saalaa booda</li>
              <li>Ulfa dachaa</li>
              <li>Dhiigni dahumsa duraa</li>
              <li>Dhiibbaa dhiigaa haaraa jalqabu ykn olka’ee</li>
              <li>Oligohydramnios ykn polyhydramnios</li>
              <li>Guddina mucaa gadameessaa daangessuu / Guddina gadameessaa dhabuu</li>
              <li>Gadameessa dameedhaaf guddaa</li>
              <li>Hir’ina dhiigaa</li>
              <li>Haadha Rh-sensitized</li>
              <li>Infeekshinii sirnaa</li>
              <li>Dhukkuba pyelonephritis cimaa</li>
              <li>UTI gadi aanaa irra deddeebiin</li>
              <li>Dhukkuba qaama saalaa baakteeriyaa</li>
              <li>Dhukkuba sukkaaraa ulfaa</li>
              <li>Dha’umsa yeroo malee</li>
              <li>Ulfa yeroo boodaa</li>
              <li>Dhiyeessi/soba hin baramne</li>
              <li>Ciccabbii da’umsa duraa meembraanota daa’imaa</li>
              <li>Dhukkuba kooriyaaamniyooniti</li>
              <li>Qaama gadameessaa gabaabaa</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
      </p><br><br>`,                  
"3.1.1": `<h2>3.1.1 <strong>Gorsaa fi kunuunsa fayyaa: </strong> </h2> <p> 

<h2>Naannoowwan Gorsaa fi kunuunsa Fayyaa Gurguddoo Yeroo hordooffi dahumsaan dura</h2>

  <div class="container3">
    <div class="box">
      <h3>1. Gorsa Fooyya’iinsa Akkaataa Jireenyaa irratti</h3>
      <p>Gorsi yeroo hordooffi kennamu adeemsa qunnamtii iccitii karaa lamaa kan of keessatti hammate yoo ta’u, kunis dubartoonni ulfaa dhimma dhuunfaa isaanii akka qoratan, murtoo akka kennan, fi tarkaanfii akka karoorfatan gargaara. Yeroo jalqabaaf gara dhaabbata fayyaa yeroo dhufan, hedduun isaanii sheekkoo waa’ee ulfaa fi da’umsaa ykn muuxannoo gadhee darbeetiin burjaaja’u. Dhiyeessitoonni fooyya’iinsa akkaataa jireenyaa kan akka nyaataa, boqonnaa, sochii qaamaa, dhugaatii alkoolii fi tamboo irraa fagaachuu, fi dhiphina to’achuu yeroo ulfaa hunda irratti gorsuu qabu.</p>
    <img src="/LifeStyle.jpg" alt="Logo" class="picture3"/>
     
    </div>

    <div class="box">
      <h3>2. Gorsa Mallattoolee Balaa yeroo ulfa</h3>
      <p>Dubartoonni tokko tokko ulfa kanaan duraa irraa kan ka’e rakkoolee ykn yaaddoo duraanuu qabaachuu danda’u. Gorsi mallattoolee balaa kanneen akka mataa dhukkubbii cimaa, dhiiguu qaama saalaa, ija jajjaboo, ykn sochii daa’imaa hir’achuu of keessatti qabachuu qaba. Dubartoonni gaaffii akka gaafatan jajjabeessuun burjaajii qulqulleessuuf isaan gargaara. Gorsi umurii ulfaa wajjin kan walsimu ta’uu qaba garuu yeroo ulfaa hunda irra deddeebi’amuu qaba.</p>
    <img src="/Danger.jpg" alt="Logo" class="picture3"/>
       
    </div>

    <div class="box">
      <h3>3. Qophii Dahumsaa fi Rakkoolee mudataniif</h3>
      <p>Tajaajiltoonniykn ogeessoonni fayyaa, hadhooli fi abba mana isaanii da’umsaa fi balaa tasaa mudachuu danda’uuf qophaa’uu irratti hirmaachisuu qabu. Kunis bakka da’umsaa adda baasuu, geejjibaa, arjoomtoota dhiigaa fi sirna deeggarsa kan dabalatudha. Gorsi rakkoolee gurguddoo irratti mari’achuu, furmaata maddisiisuu, fi daawwannaa ANC idilee fi balaa tasaa ANC dhiibbaa fi deebii kennuuf karoorfachuu of keessatti qabachuu qaba.
</p>
    <img src="/Preparedness.avif" alt="Logo" class="picture3"/>
       
      </div>
  </div>

</p>`,

  }
 
  };
const tocItems = {
      en: {
        "1.1": "1.1 Introduction",
        "1.2": "1.2 Audience",
        "1.3": "1.3 Purpose",
        "1.4": "1.4 Development Approach ",

        "2.1": "2.1  PRECONCEPTION CARE",
        "2.2": "2.2  Message for Client",

        "3.1": "3.1 ANTENATAL CARE",
        "3.1.1": "3.1.1  Counseling and health promotion "
      },
      am: {
        "1.1": "1.1 መግቢያ",
        "1.2": "1.2 ባለድርሻ አካል",
        "1.3": "1.3 አላማ",
        "1.4": "1.4 የዝግጅት ሂድት",


        "2.1": "2.1 የቅድመ እርግዝና እንክብካቤ ",
        "2.2": "2.2 መልክት ለተገልጋዮች",
        
        "3.1": "3.1 የቅድመ ወሊድ እንክብካቤ",
        "3.1.1": "3.1.1 ምክርና ጤና ማበልጸግ", 
      },
      om: {
        "1.1": "1.1 Seensa",
        "1.2": "1.2 Qooda fudhattoota",
        "1.3": "1.3 Kaayyoo",
        "1.4": "1.4 Adeemsa Qoophaa'ina",

        "2.1": "2.1 Kunuunsa Ulfaawuun dura",
        "2.2": "2.2 Ergaa Maamiltootaf",

        "3.1":"KUNUUNSA DAHUMMSAAN DURA",
        "3.1.1": "Gorsaa fi guddina fayyaa",

      }
    };
 // Populate Table of Contents
function populateTOC() {
  tocSelect.innerHTML = `<option value="">-- Table of Contents --</option>`;
  const tocData = tocItems[currentLang];
  const optgroup = document.createElement("optgroup");
  optgroup.label = "Content";
  Object.keys(tocData).forEach(key => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = tocData[key];
    optgroup.appendChild(option);
  });
  tocSelect.appendChild(optgroup);
}

tocSelect.addEventListener("change", () => {
  const selectedValue = tocSelect.value;
  const content = contentDetails[currentLang][selectedValue];
  if (content) {
    contentArea.innerHTML = content;
  } else {
    contentArea.innerHTML = `<p>Content not available for this section.</p>`;
  }
});

languageSelect.addEventListener("change", () => {
  currentLang = languageSelect.value;
  populateTOC();
  contentArea.innerHTML = "";
});

populateTOC();

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  suggestions.innerHTML = "";
  if (query.length > 0) {
    for (let key in contentDetails[currentLang]) {
      const content = contentDetails[currentLang][key];
      if (content.toLowerCase().includes(query)) {
        const suggestion = document.createElement("div");
        suggestion.textContent = tocItems[currentLang][key];
        suggestion.classList.add("suggestion");
        suggestion.addEventListener("click", () => {
          contentArea.innerHTML = content;
          tocSelect.value = key;
          suggestions.innerHTML = "";
        });
        suggestions.appendChild(suggestion);
      }
    }
  }
});

resetSearch.addEventListener("click", () => {
  searchInput.value = "";
  suggestions.innerHTML = "";
  contentArea.innerHTML = "";
  tocSelect.value = "";
});

settingsBtn.addEventListener("click", () => {
  sidePanel.style.display = "block";
});

closePanel.addEventListener("click", () => {
  sidePanel.style.display = "none";
});

function showModal(type) {
  const modal = document.getElementById("modal");
  const modalText = document.getElementById("modalText");
  let content = "";
  if (type === "about") {
    content = "<h3>About</h3><p>This Health Education Guideline app is designed to provide multilingual guidance on maternal health.</p>";
  } else if (type === "help") {
    content = "<h3>Help</h3><p>Use the search bar or Table of Contents to find topics. Change language using the dropdown on the side panel.</p>";
  }
  modalText.innerHTML = content;
  modal.classList.remove("hidden");
}

document.getElementById("modalClose").addEventListener("click", () => {
  document.getElementById("modal").classList.add("hidden");
});

window.showModal = function (type) {
  alert(type === 'about' ?
    "This is EKGH Health Education guideline app Developed by Solomon Abebe(MD, MPH in RH & Software Student)." :
    "Contact support for help.");
};

window.changeLanguage = function (lang) {
  currentLang = lang;
  let message = "";
  switch (lang) {
    case "am":
      message = "ቋንቋ ወደ አማርኛ ተቀይሯል። ዝርዝር ምድብ ይምረጡ።";
      break;
    case "om":
      message = "Afaan filatame Afaan Oromoo dha. Kutaa tokko filadhu.";
      break;
    case "en":
    default:
      message = "Language changed to English. Select a section to see content.";
  }
  contentArea.innerHTML = `<p>${message}</p>`;
};

document.getElementById("settingsBtn").addEventListener("click", () => {
  document.getElementById("sidePanel").classList.toggle("open");
});

document.getElementById("closePanel").addEventListener("click", () => {
  document.getElementById("sidePanel").classList.remove("open");
});

document.addEventListener("DOMContentLoaded", () => {
  const darkModeIcon = document.getElementById("darkModeIcon");

  if (!darkModeIcon) {
    console.error("darkModeIcon not found");
    return;
  }

  darkModeIcon.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    darkModeIcon.textContent =
      document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
  });
});


    // Create QR code for Web App
  new QRCode(document.getElementById("webQrCode"), {
    text: "https://healthedu17.netlify.app",
    width: 100,
    height: 100
  });

  // Create QR code for APK
  new QRCode(document.getElementById("qrTest"), {
    text: window.location.origin + "/HEmyApp.apk",
    width: 100,
    height: 100
  });
  
document.getElementById("fontSizeRange").addEventListener("input", function () {
  document.body.style.fontSize = this.value + "px";
});

document.getElementById("resetSearch").addEventListener("click", () => {
  const input = document.getElementById("searchInput");
  const suggestions = document.getElementById("suggestions");
  input.value = "";
  suggestions.innerHTML = "";
});

document.getElementById('printBtn').addEventListener('click', () => {
  setTimeout(() => window.print(), 100);
});

const apkUrl = "https://healthedu17.netlify.app/HEmyApp.apk";

const registerServiceWorker = async () => {
  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
      });
      if (registration.installing) {
        console.log("Service worker installing");
      } else if (registration.waiting) {
        console.log("Service worker installed");
      } else if (registration.active) {
        console.log("Service worker active");
      }
    } catch (error) {
      console.error(`Registration failed with ${error}`);
    }
  }
};

registerServiceWorker();
});