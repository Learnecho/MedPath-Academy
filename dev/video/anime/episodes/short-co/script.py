# Vertical Short from the cellular-injury lesson: carbon monoxide fools the pulse oximeter
S=[
("hook","a","The monitor says ninety-nine percent. But this blood is full of poison."),
("bus","a","This is Ruby, a red blood cell. She has seats for oxygen."),
("co","a","Then carbon monoxide gets on. It grips two hundred times tighter than oxygen, and it won't leave."),
("fool","a","A standard monitor can't tell the difference. So it still says ninety-nine."),
("case1","a","Your turn. On a winter night, a whole family has headaches. They use an old gas heater. After fresh air, what is the treatment?"),
("case1","b","One hundred percent oxygen. It pushes the carbon monoxide off the seats."),
("end","a","Watch the full lesson on MedPath Academy."),
]
SAY=[]
MED=1
KEY=-2
BPM=120
POPS=[("bus","a",.1),("fool","a",.7)]
HITS=[("hook","a",.05),("hook","a",.9),("co","a",.15),("co","a",.5)]
