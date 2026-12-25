# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Two lumps. The same size. The same place. One of them can sit there quietly for thirty years. The other one can kill."),
("hook","b","From the outside, you can't tell them apart. And even a name can fool you. Melanoma sounds like something harmless. It isn't."),
("hook","c","So how do you tell a quiet neighbor from a killer?"),
("def","a","Normal cells follow orders. A signal says grow, and they grow. The signal stops, and they stop. But one day, the DNA of one cell changes. Now it grows without orders, even when the signal is gone."),
("def","b","That is a neoplasm: a new growth that runs on its own program. The word tumor just means a swelling, but today, we almost always use it for a neoplasm."),
("clone","a","All the cells of a tumor come from one first cell. They are copies: a clone. Hyperplasia is different. There, many cells answer a signal. And when the signal stops, the tissue goes back."),
("clone","b","Can you prove a clone? Yes. Normal plasma cells make a mix of light chains, kappa and lambda. A plasma cell tumor makes only one kind. In a lymphoma, every cell carries the same antigen receptor gene."),
("ck1","a","Quick check. In a lymph node, all the B cells make kappa. None of them makes lambda. What does that tell you?"),
("ck1","b","They are one clone. A normal reaction would be a mix."),
("part","a","Every solid tumor has two parts. Parenchyma: the tumor cells themselves. They decide the name, and the behavior. Stroma: the support, with fibers and blood vessels. It feeds them. Some cancers make so much fibrous stroma that they feel hard. That's desmoplasia."),
("twins","a","Now, meet our two suspects. This is Ben. He's benign. And this is Mal. He's malignant. Malignant means cancer. We'll judge them with four questions."),
("look","a","Question one: do they still look like home? That's differentiation. Ben looks a lot like his parent cells. Some cancers do too. But others look like nobody at all. That's anaplasia."),
("look","b","How do you see it? The cells have many sizes and shapes: pleomorphism. The nuclei are big and dark, and they almost fill the cell. Some mitoses pull in three directions. And all order is lost."),
("fast","a","Question two: how fast do they grow? Ben is usually slow. Mal is usually faster, and he can outgrow his blood supply, so his center dies. But speed is only a clue. It doesn't prove anything."),
("edge","a","Question three: what does the border look like? Ben grows like a balloon. He pushes, and he often has a capsule. A surgeon can shell him out. Mal grows like roots, right into the tissue around him. That's invasion. So surgeons also remove a margin of normal tissue."),
("trav","a","Question four: has he traveled? Cancer cells can enter the lymph or the blood, and start to grow somewhere else. That's metastasis. Benign tumors don't do this. So metastasis proves that a tumor is malignant."),
("ck2","a","Quick check. Which finding, all by itself, proves that a tumor is malignant?"),
("ck2","b","A deposit in a distant organ. Size and speed are only clues."),
("name","a","Now, the names. For benign tumors, take the tissue, and add oma. Fat: lipoma. Cartilage: chondroma. Smooth muscle: leiomyoma. Glands: adenoma. Fingers on a surface: papilloma."),
("name","b","For malignant tumors, ask where they come from. From epithelium: carcinoma. Adenocarcinoma makes glands. Squamous cell carcinoma makes keratin. From connective tissue or muscle: sarcoma. So a lipoma is benign, and a liposarcoma is malignant."),
("name","c","Blood cancers have their own names. Leukemia fills the marrow and the blood. Lymphoma makes masses in lymph tissue. And myeloma is a tumor of plasma cells."),
("trap","a","And here is the trap. These names end in oma, but all of them are cancers: melanoma, lymphoma, seminoma, mesothelioma, hepatoma. So don't trust the ending. Trust the behavior."),
("odd","a","A few special names. A teratoma has tissues from more than one germ layer: skin, hair, even teeth. In the ovary, the mature kind is usually benign. A blastoma looks like embryonic tissue, and most are found in children."),
("odd","b","And two that sound like tumors. A hamartoma is the right tissue, but in a mess. A choristoma is normal tissue, but in the wrong place, like a bit of pancreas in the stomach wall."),
("situ","a","How does a carcinoma begin? This is Rocky, a squamous cell. In dysplasia, his layer loses its order. The cells look strange, but they stay in place. At this early stage, it can still go back."),
("situ","b","Then, strange cells fill the whole layer, from bottom to top. But the basement membrane still holds. That's carcinoma in situ. If they break through, they can reach the vessels. Now it's invasive carcinoma."),
("ck3","a","Quick check. Why can't a carcinoma in situ spread to other organs?"),
("ck3","b","The basement membrane is still intact. The cells can't reach the vessels below."),
("harm","a","One last warning. Benign doesn't mean harmless. Inside the skull, a meningioma can press on the brain. An insulinoma can make blood sugar dangerously low. And a colon adenoma can turn into cancer. So also ask: where is it, what does it make, and what can it become?"),
("case1","a","Now, three patients. Case one. A woman has very heavy periods. Her uterus holds a round mass with a clean border. The surgeon shells it out easily. Under the microscope: smooth muscle cells, all alike. What is it?"),
("case1","b","A leiomyoma, also called a fibroid. A clean border, and cells that look like home: benign."),
("case2","a","Case two. A man has a dark spot on his back. It has grown, and changed its color. The biopsy shows strange melanocytes, deep in the skin. And there are spots in his liver. His friend says: it ends in oma, so it's benign. Is he right?"),
("case2","b","No. Melanoma is malignant. It invades, and here it has already spread."),
("case3","a","Case three. A young woman has a cyst on her ovary. Inside, there is skin, hair, and even a tooth. All the tissues are mature. What is this tumor?"),
("case3","b","A mature teratoma, also called a dermoid cyst. It's usually benign."),
("end","a","So, a neoplasm is one clone that doesn't listen. Four questions: does it look like home, how fast does it grow, does it invade, and has it traveled? Carcinoma: epithelium. Sarcoma: connective tissue. And never trust the ending, oma."),
("end","b","This is MedPath Academy. Next: carcinogenesis. What broke inside that first cell?"),
]
SAY=[('add oma','add ohma'),('in oma','in ohma'),('ending, oma','ending, ohma')]
IPA={"ohma":"ˈoʊmə","neoplasm":"nˈiːoʊplˌæzəm","parenchyma":"pɚɹˈɛŋkɪmə","stroma":"stɹˈoʊmə","desmoplasia":"dˌɛzmoʊplˈeɪʒə","anaplasia":"ˌænəplˈeɪʒə","pleomorphism":"plˌiːəmˈɔːɹfɪzəm","mitoses":"maɪtˈoʊsiːz","hyperplasia":"hˌaɪpɚplˈeɪʒə","dysplasia":"dɪsplˈeɪʒə","lipoma":"lɪpˈoʊmə","chondroma":"kɑːndɹˈoʊmə","leiomyoma":"lˌaɪoʊmaɪˈoʊmə","adenoma":"ˌædənˈoʊmə","papilloma":"pˌæpɪlˈoʊmə","adenocarcinoma":"ˌædənoʊkˌɑːɹsɪnˈoʊmə","carcinoma":"kˌɑːɹsɪnˈoʊmə","sarcoma":"sɑːɹkˈoʊmə","liposarcoma":"lˌɪpoʊsɑːɹkˈoʊmə","melanoma":"mˌɛlənˈoʊmə","lymphoma":"lɪmfˈoʊmə","seminoma":"sˌɛmɪnˈoʊmə","mesothelioma":"mˌɛsoʊθˌiːliˈoʊmə","hepatoma":"hˌɛpətˈoʊmə","myeloma":"mˌaɪəlˈoʊmə","teratoma":"tˌɛɹətˈoʊmə","blastoma":"blæstˈoʊmə","hamartoma":"hˌæmɑːɹtˈoʊmə","choristoma":"kˌɔːɹɪstˈoʊmə","insulinoma":"ˌɪnsəlɪnˈoʊmə","in situ":"ɪn sˈaɪtuː","metastasis":"mətˈæstəsɪs","carcinogenesis":"kˌɑːɹsɪnədʒˈɛnəsɪs","keratin":"kˈɛɹətɪn","neoplasia":"nˌiːoʊplˈeɪʒə","melanocytes":"mˈɛlənəsˌaɪts","mal":"mˈæl"}
MED=1
KEY=-2
BPM=96
POPS=[("twins","a",.2),("twins","a",.45),("name","a",.3),("name","a",.43),("name","a",.57),("name","a",.7),("name","a",.83),("trap","a",.5)]
HITS=[("hook","a",.02),("hook","a",.85),("def","a",.6),("trav","a",.5),("situ","b",.7),("trap","a",.05)]
