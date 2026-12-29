/* Station 1: play / plays. The question bank.
   sentence: {word} is who is doing it, ___ is where the verb goes
   verb: the plain form. many: true = plain form is right, false = add "s"
   picture: the drawing shown (Easy and Medium). riders: who boards the train
   why: the explanation. mystery: true = a new idea the student guesses
   The game plays the first 8 questions of each level. */
const BANK = {
  easy: [
    {sentence: "The {cat} ___.", verb: "sleep", many: false, picture: "cat", riders: ["cat0"], why: "One cat, so the verb takes S."},
    {sentence: "The {boys} ___.", verb: "run", many: true, picture: "run", riders: ["boy0", "boy1"], why: "More than one boy, so the verb has no S."},
    {sentence: "The {girls} ___.", verb: "read", many: true, picture: "read", riders: ["girl0", "girl1"], why: "More than one girl, so the verb has no S."},
    {sentence: "The {goat} ___.", verb: "eat", many: false, picture: "goat", riders: ["goat"], why: "One goat, so the verb takes S."},
    {sentence: "The {birds} in the tree ___.", verb: "sing", many: true, picture: "tree", riders: ["bird", "bird"], why: "The birds sing, not the tree. Many birds, so no S."},
    {sentence: "The {girl} with two books ___.", verb: "jump", many: false, picture: "books", riders: ["girl0"], why: "One girl jumps, not the books. So add S."},
    {sentence: "The {bird} ___.", verb: "drink", many: false, picture: "drink", riders: ["bird"], why: "One bird, so the verb takes S."},
    {sentence: "The {cats} ___.", verb: "play", many: true, picture: "wool", riders: ["cat0", "cat1"], why: "More than one cat, so the verb has no S."},
  ],
  medium: [
    {sentence: "The {boys} with the red ball ___ cricket after school.", verb: "play", many: true, picture: "cricket", riders: ["boy0", "boy1"], why: "The boys play, not the ball. Many boys, so no S."},
    {sentence: "The {girl} with two bags ___ tea in the morning.", verb: "drink", many: false, picture: "tea", riders: ["girl0"], why: "One girl drinks, not the bags. So add S."},
    {sentence: "My two {cats} ___ all day.", verb: "sleep", many: true, picture: "cats", riders: ["cat0", "cat1"], why: "Two is more than one, so no S."},
    {sentence: "The {girls} from that house ___ to school together.", verb: "walk", many: true, picture: "walk", riders: ["girl0", "girl1"], why: "The girls walk, not the house. Many girls, so no S."},
    {sentence: "Every {boy} in our street ___ mangoes.", verb: "like", many: false, picture: "mango", riders: ["boy0", "boy1", "boy2"], why: "“Every boy” means the boys one by one, so add S.", mystery: true},
    {sentence: "The {goat} with long horns ___ over the low wall.", verb: "jump", many: false, picture: "wall", riders: ["goat"], why: "One goat jumps, not the horns. So add S."},
    {sentence: "The {girls} in red ___ songs at the school party.", verb: "sing", many: true, picture: "party", riders: ["girl0", "girl2"], why: "Many girls, so no S. “In red” tells us which girls."},
    {sentence: "The green {parrot} ___ on our roof at noon.", verb: "sit", many: false, picture: "roof", riders: ["bird"], why: "One parrot, so the verb takes S."},
  ],
  hard: [
    {sentence: "The {leaves} of a mango tree ___ food from sunlight.", verb: "make", many: true, riders: ["leaf", "leaf"], why: "“Leaves” do the work, not “tree”. Many leaves, so no S."},
    {sentence: "A {chart} of the human bones ___ in the lab.", verb: "hang", many: false, riders: ["chart"], why: "It is one chart. “Bones” only tells us what it shows."},
    {sentence: "{One} of the planets near us ___ red at night.", verb: "look", many: false, riders: ["planet"], why: "“One of the planets” is only one planet, so add S.", mystery: true},
    {sentence: "The {farmers} near the River Indus ___ water from it.", verb: "take", many: true, riders: ["boy1", "boy2"], why: "“Farmers” take the water, not the river. No S."},
    {sentence: "A {computer} with two screens ___ more electricity.", verb: "need", many: false, riders: ["computer"], why: "The computer needs it, not the screens. One computer, so add S."},
    {sentence: "Either the teacher or the {students} ___ the science lab.", verb: "clean", many: true, riders: ["girl1", "boy0"], why: "With “either … or”, the nearer word decides: “students”. No S.", mystery: true},
    {sentence: "The {pictures} in this history book ___ us about old Lahore.", verb: "tell", many: true, riders: ["picture", "picture"], why: "“Pictures” do the telling, not “book”. No S."},
    {sentence: "The {number} of cars on our roads ___ year by year.", verb: "grow", many: false, riders: ["number"], why: "“The number” is one thing, even if the cars are many.", mystery: true},
  ],
};
