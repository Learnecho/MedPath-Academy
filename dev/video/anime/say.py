# Exact sounds (IPA, Kokoro's phoneme set) for medical words the voice gets wrong. Used when script.py sets MED=1. Add words here, whole words only.
import re
MED={k:v for k,v in (l.split(' ',1) for l in """karyorrhexis kˌæɹioʊɹˈɛksɪs
karyolysis kˌæɹiˈɑːləsɪs
apoptosis ˌæpəptˈoʊsɪs
saponification səˌpɑːnɪfɪkˈeɪʃən
fibrinoid fˈaɪbɹənˌɔɪd
glutathione ɡlˌuːtəθˈaɪoʊn
acetaminophen əsˌiːtəmˈɪnəfən
paracetamol pˌæɹəsˈiːtəmˌɔːl
catalase kˈæɾəlˌeɪs
ceruloplasmin səɹˌuːloʊplˈæzmɪn
apolipoprotein ˌæpoʊlˌɪpoʊpɹˈoʊtiːn
peroxidation pɚɹˌɑːksɪdˈeɪʃən
n-acetylcysteine ˌɛn əsˌiːtəl sˈɪstiːn
troponin tɹˈoʊpənɪn
transthyretin tɹænsθˈaɪɹətɪn
leukotriene lˌuːkətɹˈaɪiːn
leukotrienes lˌuːkətɹˈaɪiːnz
cyclooxygenase sˌaɪkloʊˈɑːksɪdʒənˌeɪs
lipoxygenase lɪpˈɑːksɪdʒənˌeɪs
bradykinin bɹˌeɪdikˈaɪnɪn
kinin kˈaɪnɪn
transferrin tɹænsfˈɛɹɪn
reperfusion ɹˌiːpɚfjˈuːʒən
kinins kˈaɪnɪnz
macrophage mˈækɹəfˌeɪdʒ
macrophages mˈækɹəfˌeɪdʒᵻz
venules vˈɛnjuːlz
calcitonin kˌælsɪtˈoʊnɪn
apoptosome ɐpˈɑːptəsˌoʊm
apoptotic ˌæpəptˈɑːɾɪk
caspase kˈæspeɪs
caspases kˈæspeɪsᵻz
microglia maɪkɹˈɑːɡliə
meningioma mənˌɪndʒiˈoʊmə
preeclampsia pɹˌiːɪklˈæmpsiə
lipase lˈaɪpeɪs
phosphatidylserine fˌɑːsfətˌaɪdɪlsˈɛɹiːn
venetoclax vənˈɛtəklˌæks
perforin pˈɜːfɚɹɪn
granzyme ɡɹˈænzaɪm
syndactyly sɪndˈæktɪli
lymphoproliferative lˌɪmfoʊpɹəlˈɪfɚɹətɪv
hyperparathyroidism hˌaɪpɚpˌæɹəθˈaɪɹɔɪdˌɪzəm
histoplasma hˌɪstəplˈæzmə
coagulative koʊˈæɡjəlˌeɪɾɪv
proteinuria pɹˌoʊtiːnˈʊɹiə
spondylitis spˌɑːndəlˈaɪɾɪs
tafamidis təfˈæmɪdɪs
birefringence bˌaɪɹɪfɹˈɪndʒəns
caz kˈæz
groin ɡɹˈɔːɪn
boy bˈY
boys bˈYz
boy's bˈYz
boyfriend bˈYfɹˌɛnd
cytochrome sˈaɪɾoʊkɹˌoʊm
lipoic lɪpˈoʊɪk
carboxylase kɑːɹbˈɑːksɪlˌeɪs
arsenic ˈɑːɹsnɪk
wernicke vˈɛɹnɪki
encephalopathy ɛnsˌɛfəlˈɑːpəθi
dimercaprol dˌaɪmɚkˈæpɹɔːl
isocitrate ˌaɪsoʊsˈɪtɹeɪt
aconitase əkˈɑːnɪtˌeɪs
alpha-ketoglutarate ˌælfə kˌiːtoʊɡlˈuːtəɹˌeɪt
succinyl sˈʌksɪnˌɪl
fumarate fjˈuːməɹˌeɪt
fumarase fjˈuːməɹˌeɪs
malate mˈeɪleɪt
fluoroacetate flˌʊɹoʊˈæsətˌeɪt
fluorocitrate flˌʊɹoʊsˈɪtɹeɪt
hydroxyglutarate haɪdɹˌɑːksiɡlˈuːtəɹˌeɪt
biotin bˈaɪətɪn
rotenone ɹˈoʊtənˌoʊn
antimycin ˌæntimˈaɪsɪn
oligomycin ˌɑːlɪɡoʊmˈaɪsɪn
hydroxocobalamin haɪdɹˌɑːksoʊkoʊbˈæləmɪn
thermogenin θɚmˈɑːdʒənɪn
gluconeogenesis ɡlˌuːkoʊnˌiːoʊdʒˈɛnəsɪs
bisphosphatase bˌɪsfˈɑːsfətˌeɪs
glycogenin ɡlˌaɪkoʊdʒˈɛnɪn
debranching diːbɹˈæntʃɪŋ
gierke ɡˈɪɹkə
pompe pˈɑːmpeɪ
mcardle məkˈɑːɹdəl
andersen ˈændɚsən
maltase mˈɔːlteɪs
ketogenic kˌiːtoʊdʒˈɛnɪk
pee-dee-aitch pˌiːdˌiːˈeɪtʃ
en-ay-dee-aitch ˌɛnˌeɪdˌiːˈeɪtʃ
en-ay-dee ˌɛnˌeɪdˈiː
ef-ay-dee-aitch ˌɛfˌeɪdˌiːˈeɪtʃ
ef-ay-dee ˌɛfˌeɪdˈiː
gee-tee-pee dʒˌiːtˌiːpˈiː
ay-dee-pee ˌeɪdˌiːpˈiː
ay-tee-pee ˌeɪtˌiːpˈiː
ay-em-pee ˌeɪˌɛmpˈiː
tee-see-ay tˌiːsˌiːˈeɪ
dee-en-pee dˌiːˌɛnpˈiː
you-see-pee jˌuːsˌiːpˈiː
you-dee-pee jˌuːdˌiːpˈiː
pee-ef-kay pˌiːˌɛfkˈeɪ
pep-see-kay pˈɛpsˌiːkˈeɪ
pepp pˈɛp
ayx ˈeɪ
co-a koʊˈeɪ""".splitlines())}
try:
    import script;MED.update({k.lower():v for k,v in getattr(script,"IPA",{}).items()}) # per-episode words: IPA={"AA":"..."}
except ImportError:pass
# the letter A in a spelled abbreviation ("A L T", "C E A") is said "ay", not "uh"
RX=re.compile(r"((?<![\w-])(?:"+"|".join(sorted(map(re.escape,MED),key=len,reverse=True))+r")(?![\w])|(?-i:\bA(?= (?:[A-Z]|one|two)\b)|(?<=\b[A-Z] )A\b))",re.I);MED["a"]="ˈeɪ"
def phon(tok,s):
    """text -> phonemes, with MED words replaced"""
    o=''
    for i,p in enumerate(RX.split(s)):
        if i%2:o=o.rstrip()+' '+MED[p.lower()]
        elif p.strip():
            q=tok.phonemize(p.strip(),'en-us').strip();o+=('' if p.strip()[0] in '.,:;?!\'' else ' ')+q
    return o.strip()
