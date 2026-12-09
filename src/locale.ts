import type {Lang} from './content'
const labels=new Map(`
5-Year Report Card|पाँच साल का रिपोर्ट कार्ड|ਪੰਜ ਸਾਲਾਂ ਦਾ ਰਿਪੋਰਟ ਕਾਰਡ
Citizen Connect Programme|नागरिक संपर्क कार्यक्रम|ਨਾਗਰਿਕ ਸੰਪਰਕ ਪ੍ਰੋਗਰਾਮ
Community Development Priorities|सामुदायिक विकास की प्राथमिकताएँ|ਭਾਈਚਾਰਕ ਵਿਕਾਸ ਦੀਆਂ ਤਰਜੀਹਾਂ
Community Governance Programme|सामुदायिक प्रशासन कार्यक्रम|ਭਾਈਚਾਰਕ ਪ੍ਰਸ਼ਾਸਨ ਪ੍ਰੋਗਰਾਮ
Community Development Programme|सामुदायिक विकास कार्यक्रम|ਭਾਈਚਾਰਕ ਵਿਕਾਸ ਪ੍ਰੋਗਰਾਮ
Jan Sansad, Lok Milni and Public Outreach|जन संसद, लोक मिलनी और जनसंपर्क|ਜਨ ਸੰਸਦ, ਲੋਕ ਮਿਲਣੀ ਅਤੇ ਲੋਕ ਸੰਪਰਕ
Ward-wise Community Work|वार्डवार सामुदायिक काम|ਵਾਰਡ ਅਨੁਸਾਰ ਭਾਈਚਾਰਕ ਕੰਮ
Transparency and Partnerships|पारदर्शिता और साझेदारियाँ|ਪਾਰਦਰਸ਼ਤਾ ਅਤੇ ਭਾਈਵਾਲੀਆਂ
Siksha Sudhaar · Education|शिक्षा सुधार · शिक्षा|ਸਿੱਖਿਆ ਸੁਧਾਰ · ਸਿੱਖਿਆ
Health|स्वास्थ्य|ਸਿਹਤ
Roads and infrastructure|सड़कें और बुनियादी ढाँचा|ਸੜਕਾਂ ਅਤੇ ਬੁਨਿਆਦੀ ਢਾਂਚਾ
Power|बिजली|ਬਿਜਲੀ
Community and citizen-led work|नागरिक और सामुदायिक पहलें|ਨਾਗਰਿਕ ਅਤੇ ਭਾਈਚਾਰਕ ਪਹਿਲਾਂ
Tourism, culture and religious heritage|पर्यटन, संस्कृति और धार्मिक विरासत|ਸੈਰ-ਸਪਾਟਾ, ਸੱਭਿਆਚਾਰ ਅਤੇ ਧਾਰਮਿਕ ਵਿਰਾਸਤ
Women, children and social welfare|महिला, बाल और समाज कल्याण|ਔਰਤਾਂ, ਬੱਚੇ ਅਤੇ ਸਮਾਜ ਭਲਾਈ
Drug prevention and law and order|नशा रोकथाम और कानून व्यवस्था|ਨਸ਼ਾ ਰੋਕਥਾਮ ਅਤੇ ਕਾਨੂੰਨ ਵਿਵਸਥਾ
Business, markets and employment|व्यापार, बाज़ार और रोज़गार|ਵਪਾਰ, ਬਾਜ਼ਾਰ ਅਤੇ ਰੁਜ਼ਗਾਰ
Governance and administration|शासन और प्रशासन|ਸ਼ਾਸਨ ਅਤੇ ਪ੍ਰਸ਼ਾਸਨ
Municipal governance · MC and AIT meetings|नगर प्रशासन · नगर निगम और सुधार ट्रस्ट|ਨਗਰ ਪ੍ਰਸ਼ਾਸਨ · ਨਗਰ ਨਿਗਮ ਅਤੇ ਸੁਧਾਰ ਟਰੱਸਟ
Sewerage, water and drains|सीवर, पानी और नाले|ਸੀਵਰੇਜ, ਪਾਣੀ ਅਤੇ ਨਾਲੇ
Roads, lights and parks|सड़कें, रोशनी और पार्क|ਸੜਕਾਂ, ਬੱਤੀਆਂ ਅਤੇ ਪਾਰਕ
Municipal services|नगर सेवाएँ|ਨਗਰ ਸੇਵਾਵਾਂ
S.H.E. Society and settlement outreach|S.H.E. सोसाइटी और बस्ती में संपर्क|S.H.E. ਸੋਸਾਇਟੀ ਅਤੇ ਬਸਤੀ ਵਿੱਚ ਸੰਪਰਕ
Women and children|महिलाएँ और बच्चे|ਔਰਤਾਂ ਅਤੇ ਬੱਚੇ
Health and Nasha Mukti|स्वास्थ्य और नशा मुक्ति|ਸਿਹਤ ਅਤੇ ਨਸ਼ਾ ਮੁਕਤੀ
Youth, sports and culture|युवा, खेल और संस्कृति|ਨੌਜਵਾਨ, ਖੇਡਾਂ ਅਤੇ ਸੱਭਿਆਚਾਰ
Business and markets|व्यापार और बाज़ार|ਵਪਾਰ ਅਤੇ ਬਾਜ਼ਾਰ
Jan Sansad and Lok Milni|जन संसद और लोक मिलनी|ਜਨ ਸੰਸਦ ਅਤੇ ਲੋਕ ਮਿਲਣੀ
Door-to-door and Ghar-Ghar|घर-घर संपर्क|ਘਰ-ਘਰ ਸੰਪਰਕ
MLA office and camps|विधायक कार्यालय और शिविर|ਵਿਧਾਇਕ ਦਫ਼ਤਰ ਅਤੇ ਕੈਂਪ
Social media and phone contact|सोशल मीडिया और फ़ोन संपर्क|ਸੋਸ਼ਲ ਮੀਡੀਆ ਅਤੇ ਫ਼ੋਨ ਸੰਪਰਕ
Volunteer network|स्वयंसेवक नेटवर्क|ਵਲੰਟੀਅਰ ਨੈੱਟਵਰਕ
Ward and locality records|वार्ड और इलाकों के रिकॉर्ड|ਵਾਰਡਾਂ ਅਤੇ ਇਲਾਕਿਆਂ ਦੇ ਰਿਕਾਰਡ
Oversight and partners|निगरानी और भागीदार|ਨਿਗਰਾਨੀ ਅਤੇ ਭਾਈਵਾਲ
Livelihoods and income support|आजीविका और आय सहायता|ਰੋਜ਼ੀ-ਰੋਟੀ ਅਤੇ ਆਮਦਨ ਸਹਾਇਤਾ
Food and nutrition|भोजन और पोषण|ਭੋਜਨ ਅਤੇ ਪੋਸ਼ਣ
Quality Education|गुणवत्तापूर्ण शिक्षा|ਮਿਆਰੀ ਸਿੱਖਿਆ
Gender Equality|लैंगिक समानता|ਲਿੰਗ ਸਮਾਨਤਾ
Clean Water & Sanitation|स्वच्छ जल और स्वच्छता|ਸਾਫ਼ ਪਾਣੀ ਅਤੇ ਸਫ਼ਾਈ
Affordable Energy|किफ़ायती ऊर्जा|ਕਿਫ਼ਾਇਤੀ ਊਰਜਾ
Skills and employment|कौशल और रोज़गार|ਹੁਨਰ ਅਤੇ ਰੁਜ਼ਗਾਰ
Industry and innovation|उद्योग और नवाचार|ਉਦਯੋਗ ਅਤੇ ਨਵੀਨਤਾ
Social welfare|समाज कल्याण|ਸਮਾਜ ਭਲਾਈ
Public spaces and local services|सार्वजनिक स्थल और स्थानीय सेवाएँ|ਜਨਤਕ ਥਾਵਾਂ ਅਤੇ ਸਥਾਨਕ ਸੇਵਾਵਾਂ
Responsible consumption|ज़िम्मेदार उपभोग|ਜ਼ਿੰਮੇਵਾਰ ਖਪਤ
Climate preparedness|जलवायु संबंधी तैयारी|ਜਲਵਾਯੂ ਲਈ ਤਿਆਰੀ
Waterways|जलमार्ग|ਜਲਮਾਰਗ
Animal welfare and biodiversity|पशु कल्याण और जैव विविधता|ਪਸ਼ੂ ਭਲਾਈ ਅਤੇ ਜੈਵ ਵਿਭਿੰਨਤਾ
Legal aid and public safety|कानूनी सहायता और जन सुरक्षा|ਕਾਨੂੰਨੀ ਸਹਾਇਤਾ ਅਤੇ ਜਨਤਕ ਸੁਰੱਖਿਆ
New Amritsar Sports Park|न्यू अमृतसर खेल पार्क|ਨਿਊ ਅੰਮ੍ਰਿਤਸਰ ਖੇਡ ਪਾਰਕ
Amritsar East|अमृतसर पूर्व|ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ
Constituency work|निर्वाचन क्षेत्र के काम|ਹਲਕੇ ਦੇ ਕੰਮ
Ward 35 · New Amritsar|वार्ड 35 · न्यू अमृतसर|ਵਾਰਡ 35 · ਨਿਊ ਅੰਮ੍ਰਿਤਸਰ
Synthetic jogging track|सिंथेटिक जॉगिंग ट्रैक|ਸਿੰਥੈਟਿਕ ਜੌਗਿੰਗ ਟਰੈਕ
Acrylic-surface badminton court|ऐक्रिलिक बैडमिंटन कोर्ट|ਐਕ੍ਰਿਲਿਕ ਬੈਡਮਿੰਟਨ ਕੋਰਟ
Basketball court|बास्केटबॉल कोर्ट|ਬਾਸਕਟਬਾਲ ਕੋਰਟ
Volleyball court|वॉलीबॉल कोर्ट|ਵਾਲੀਬਾਲ ਕੋਰਟ
Skating track|स्केटिंग ट्रैक|ਸਕੇਟਿੰਗ ਟਰੈਕ
Cricket pitches|क्रिकेट पिचें|ਕ੍ਰਿਕਟ ਪਿੱਚਾਂ
Facilities listed in the supplied project brief|परियोजना विवरण में दर्ज सुविधाएँ|ਪ੍ਰੋਜੈਕਟ ਵੇਰਵੇ ਵਿੱਚ ਦਰਜ ਸਹੂਲਤਾਂ
Read 5 Dariya News coverage|5 दरिया न्यूज़ की रिपोर्ट पढ़ें|5 ਦਰਿਆ ਨਿਊਜ਼ ਦੀ ਰਿਪੋਰਟ ਪੜ੍ਹੋ
Browse entries|प्रविष्टियाँ देखें|ਇੰਦਰਾਜ਼ ਵੇਖੋ
Browse report entries|रिपोर्ट की प्रविष्टियाँ देखें|ਰਿਪੋਰਟ ਦੇ ਇੰਦਰਾਜ਼ ਵੇਖੋ
Search the full report card|पूरा रिपोर्ट कार्ड खोजें|ਪੂਰਾ ਰਿਪੋਰਟ ਕਾਰਡ ਖੋਜੋ
Read the sources|स्रोत पढ़ें|ਸਰੋਤ ਪੜ੍ਹੋ
Programme and ward records|कार्यक्रम और वार्ड रिकॉर्ड|ਪ੍ਰੋਗਰਾਮ ਅਤੇ ਵਾਰਡ ਰਿਕਾਰਡ
Search entries|प्रविष्टियाँ खोजें|ਇੰਦਰਾਜ਼ ਖੋਜੋ
Try Ward 35 or Mudhal|वार्ड 35 या मुधल खोजें|ਵਾਰਡ 35 ਜਾਂ ਮੁੱਧਲ ਖੋਜੋ
All programmes|सभी कार्यक्रम|ਸਾਰੇ ਪ੍ਰੋਗਰਾਮ
Programme|कार्यक्रम|ਪ੍ਰੋਗਰਾਮ
No entries match your search.|खोज से कोई प्रविष्टि नहीं मिली।|ਖੋਜ ਨਾਲ ਕੋਈ ਇੰਦਰਾਜ਼ ਨਹੀਂ ਮਿਲਿਆ।
Sources and related records|स्रोत और संबंधित रिकॉर्ड|ਸਰੋਤ ਅਤੇ ਸੰਬੰਧਿਤ ਰਿਕਾਰਡ
Sources & Records|स्रोत और रिकॉर्ड|ਸਰੋਤ ਅਤੇ ਰਿਕਾਰਡ
S.H.E. Society Activity Report|S.H.E. सोसाइटी की गतिविधि रिपोर्ट|S.H.E. ਸੋਸਾਇਟੀ ਦੀ ਸਰਗਰਮੀ ਰਿਪੋਰਟ
More constituency programmes|निर्वाचन क्षेत्र के और कार्यक्रम|ਹਲਕੇ ਦੇ ਹੋਰ ਪ੍ਰੋਗਰਾਮ
Community and citizen outreach in photos|सामुदायिक और नागरिक संपर्क की तस्वीरें|ਭਾਈਚਾਰਕ ਅਤੇ ਨਾਗਰਿਕ ਸੰਪਰਕ ਦੀਆਂ ਤਸਵੀਰਾਂ
Browse by topic|विषय के अनुसार देखें|ਵਿਸ਼ੇ ਮੁਤਾਬਕ ਵੇਖੋ
Search this section|इस अनुभाग में खोजें|ਇਸ ਭਾਗ ਵਿੱਚ ਖੋਜੋ
Try Verka, solar or education|वेरका, सौर ऊर्जा या शिक्षा खोजें|ਵੇਰਕਾ, ਸੂਰਜੀ ਊਰਜਾ ਜਾਂ ਸਿੱਖਿਆ ਖੋਜੋ
No matching entries.|कोई संबंधित प्रविष्टि नहीं मिली।|ਕੋਈ ਸੰਬੰਧਿਤ ਇੰਦਰਾਜ਼ ਨਹੀਂ ਮਿਲਿਆ।
entries|प्रविष्टियाँ|ਇੰਦਰਾਜ਼
entry|प्रविष्टि|ਇੰਦਰਾਜ਼
AI-generated illustration|AI से बना सांकेतिक चित्र|AI ਨਾਲ ਬਣਿਆ ਸੰਕੇਤਕ ਚਿੱਤਰ
Concept illustration|सांकेतिक चित्र|ਸੰਕੇਤਕ ਚਿੱਤਰ
Supplied illustration|दिया गया सांकेतिक चित्र|ਦਿੱਤਾ ਸੰਕੇਤਕ ਚਿੱਤਰ
Community outreach|सामुदायिक संपर्क|ਭਾਈਚਾਰਕ ਸੰਪਰਕ
Skills training|कौशल प्रशिक्षण|ਹੁਨਰ ਸਿਖਲਾਈ
Menstrual health|मासिक धर्म स्वास्थ्य|ਮਾਹਵਾਰੀ ਸਿਹਤ
More programmes|और कार्यक्रम|ਹੋਰ ਪ੍ਰੋਗਰਾਮ
Search the 5-Year Report Card|पाँच साल का रिपोर्ट कार्ड खोजें|ਪੰਜ ਸਾਲਾਂ ਦਾ ਰਿਪੋਰਟ ਕਾਰਡ ਖੋਜੋ
Browse constituency work, community programmes and citizen outreach in Amritsar East.|अमृतसर पूर्व के विकास कार्य, सामुदायिक कार्यक्रम और नागरिक संपर्क देखें।|ਅੰਮ੍ਰਿਤਸਰ ਪੂਰਬੀ ਦੇ ਵਿਕਾਸ ਕੰਮ, ਭਾਈਚਾਰਕ ਪ੍ਰੋਗਰਾਮ ਅਤੇ ਨਾਗਰਿਕ ਸੰਪਰਕ ਵੇਖੋ।
Browse the supplied constituency entries by topic. Individual claims and figures may require independent verification.|दी गई प्रविष्टियाँ विषयवार देखें। दावों और आँकड़ों की स्वतंत्र पुष्टि की ज़रूरत हो सकती है।|ਦਿੱਤੇ ਇੰਦਰਾਜ਼ ਵਿਸ਼ੇ ਮੁਤਾਬਕ ਵੇਖੋ। ਦਾਅਵਿਆਂ ਅਤੇ ਅੰਕੜਿਆਂ ਦੀ ਸੁਤੰਤਰ ਪੁਸ਼ਟੀ ਲੋੜੀਂਦੀ ਹੋ ਸਕਦੀ ਹੈ।
Browse the supplied entries by topic. Individual claims and figures have not all been independently verified.|दी गई प्रविष्टियाँ विषयवार देखें। कुछ दावों और आँकड़ों की स्वतंत्र पुष्टि बाकी है।|ਦਿੱਤੇ ਇੰਦਰਾਜ਼ ਵਿਸ਼ੇ ਮੁਤਾਬਕ ਵੇਖੋ। ਕੁਝ ਦਾਅਵਿਆਂ ਅਤੇ ਅੰਕੜਿਆਂ ਦੀ ਸੁਤੰਤਰ ਪੁਸ਼ਟੀ ਬਾਕੀ ਹੈ।
`.trim().split('\n').map(line=>{const [key,hi,pa]=line.split('|');return [key,{hi,pa}] as const}))
export const localLabel=(lang:Lang,label:string)=>lang==='en'?label:labels.get(label)?.[lang]??label
