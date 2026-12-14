import { StudentInfo } from '../types';
import { cryptoRandom } from './avatarGenerator';

const MALE_AVATARS = [
  "/assets/avatars/t3_headshot.jpg",
  "/assets/avatars/male_1.webp",
  "/assets/avatars/male_2.webp",
  "/assets/avatars/male_3.webp",
  "/assets/avatars/male_4.webp",
  "/assets/avatars/male_5.webp",
  "/assets/avatars/male_6.webp",
  "/assets/avatars/male_7.webp",
  "/assets/avatars/male_8.webp",
  "/assets/avatars/male_9.webp",
  "/assets/avatars/male_10.webp",
  "/assets/avatars/male_11.webp",
  "/assets/avatars/male_12.webp",
  "/assets/avatars/male_13.webp",
  "/assets/avatars/male_14.webp",
  "/assets/avatars/male_15.webp",
  "/assets/avatars/male_16.webp",
  "/assets/avatars/male_17.webp",
  "/assets/avatars/male_18.webp",
  "/assets/avatars/male_19.webp",
  "/assets/avatars/male_20.webp",
  "/assets/avatars/male_21.webp",
  "/assets/avatars/male_22.webp",
  "/assets/avatars/male_23.webp",
  "/assets/avatars/male_24.webp",
  "/assets/avatars/male_25.webp",
  "/assets/avatars/male_26.webp",
  "/assets/avatars/male_27.webp",
  "/assets/avatars/male_28.webp",
  "/assets/avatars/male_29.webp",
  "/assets/avatars/male_30.webp",
  "/assets/avatars/male_31.webp",
  "/assets/avatars/male_32.webp",
  "/assets/avatars/male_33.webp",
  "/assets/avatars/male_34.webp",
  "/assets/avatars/male_35.webp",
  "/assets/avatars/male_36.webp",
  "/assets/avatars/male_37.webp",
  "/assets/avatars/male_38.webp",
  "/assets/avatars/male_39.webp",
  "/assets/avatars/male_40.webp",
  "/assets/avatars/male_41.webp",
  "/assets/avatars/male_42.webp",
  "/assets/avatars/male_43.webp",
  "/assets/avatars/male_44.webp",
  "/assets/avatars/male_45.webp",
  "/assets/avatars/male_46.webp",
  "/assets/avatars/male_47.webp",
  "/assets/avatars/male_48.webp",
  "/assets/avatars/male_49.webp",
  "/assets/avatars/male_50.webp",
  "/assets/avatars/male_51.webp",
  "/assets/avatars/male_52.webp",
  "/assets/avatars/male_53.webp",
  "/assets/avatars/male_54.webp",
  "/assets/avatars/male_55.webp",
  "/assets/avatars/male_56.webp",
  "/assets/avatars/male_57.webp",
  "/assets/avatars/male_58.webp",
  "/assets/avatars/male_59.webp"
];

const FEMALE_AVATARS = [
  "/assets/avatars/female_1.webp",
  "/assets/avatars/female_2.webp",
  "/assets/avatars/female_3.webp",
  "/assets/avatars/female_4.webp",
  "/assets/avatars/female_5.webp",
  "/assets/avatars/female_6.webp",
  "/assets/avatars/female_7.webp",
  "/assets/avatars/female_8.webp",
  "/assets/avatars/female_9.webp",
  "/assets/avatars/female_10.webp",
  "/assets/avatars/female_11.webp",
  "/assets/avatars/female_12.webp",
  "/assets/avatars/female_13.webp",
  "/assets/avatars/female_14.webp",
  "/assets/avatars/female_15.webp",
  "/assets/avatars/female_16.webp",
  "/assets/avatars/female_17.webp",
  "/assets/avatars/female_18.webp",
  "/assets/avatars/female_19.webp",
  "/assets/avatars/female_20.webp",
  "/assets/avatars/female_21.webp",
  "/assets/avatars/female_22.webp",
  "/assets/avatars/female_23.webp",
  "/assets/avatars/female_24.webp",
  "/assets/avatars/female_25.webp",
  "/assets/avatars/female_26.webp",
  "/assets/avatars/female_27.webp",
  "/assets/avatars/female_28.webp",
  "/assets/avatars/female_29.webp",
  "/assets/avatars/female_30.webp",
  "/assets/avatars/female_31.webp",
  "/assets/avatars/female_32.webp",
  "/assets/avatars/female_33.webp",
  "/assets/avatars/female_34.webp",
  "/assets/avatars/female_35.webp",
  "/assets/avatars/female_36.webp",
  "/assets/avatars/female_37.webp",
  "/assets/avatars/female_38.webp",
  "/assets/avatars/female_39.webp",
  "/assets/avatars/female_40.webp",
  "/assets/avatars/female_41.webp",
  "/assets/avatars/female_42.webp",
  "/assets/avatars/female_43.webp",
  "/assets/avatars/female_44.webp",
  "/assets/avatars/female_45.webp",
  "/assets/avatars/female_46.webp",
  "/assets/avatars/female_47.webp",
  "/assets/avatars/female_48.webp",
  "/assets/avatars/female_49.webp",
  "/assets/avatars/female_50.webp",
  "/assets/avatars/female_51.webp",
  "/assets/avatars/female_52.webp",
  "/assets/avatars/female_53.webp",
  "/assets/avatars/female_54.webp",
  "/assets/avatars/female_55.webp",
  "/assets/avatars/female_56.webp",
  "/assets/avatars/female_57.webp",
  "/assets/avatars/female_58.webp",
  "/assets/avatars/female_59.webp",
  "/assets/avatars/female_60.webp",
  "/assets/avatars/female_61.webp",
  "/assets/avatars/female_62.webp",
  "/assets/avatars/female_63.webp",
  "/assets/avatars/female_64.webp",
  "/assets/avatars/female_65.webp",
  "/assets/avatars/female_66.webp",
  "/assets/avatars/female_67.webp",
  "/assets/avatars/female_68.webp",
  "/assets/avatars/female_69.webp",
  "/assets/avatars/female_70.webp",
  "/assets/avatars/female_71.webp",
  "/assets/avatars/female_72.webp",
  "/assets/avatars/female_73.webp",
  "/assets/avatars/female_74.webp",
  "/assets/avatars/female_75.webp",
  "/assets/avatars/female_76.webp",
  "/assets/avatars/female_77.webp",
  "/assets/avatars/female_78.webp",
  "/assets/avatars/female_79.webp",
  "/assets/avatars/female_80.webp",
  "/assets/avatars/female_81.webp",
  "/assets/avatars/female_82.webp",
  "/assets/avatars/female_83.webp",
  "/assets/avatars/female_84.webp",
  "/assets/avatars/female_85.webp",
  "/assets/avatars/female_86.webp",
  "/assets/avatars/female_87.webp",
  "/assets/avatars/female_88.webp",
  "/assets/avatars/female_89.webp",
  "/assets/avatars/female_90.webp",
  "/assets/avatars/female_91.webp",
  "/assets/avatars/female_92.webp",
  "/assets/avatars/female_93.webp",
  "/assets/avatars/female_94.webp",
  "/assets/avatars/female_95.webp",
  "/assets/avatars/female_96.webp",
  "/assets/avatars/female_97.webp",
  "/assets/avatars/female_98.webp",
  "/assets/avatars/female_99.webp",
  "/assets/avatars/female_100.webp",
  "/assets/avatars/female_101.webp",
  "/assets/avatars/female_102.webp",
  "/assets/avatars/female_103.webp",
  "/assets/avatars/female_104.webp",
  "/assets/avatars/female_105.webp",
  "/assets/avatars/female_106.webp",
  "/assets/avatars/female_107.webp",
  "/assets/avatars/female_108.webp",
  "/assets/avatars/female_109.webp"
];

export const cleanDiacritics = (str: string): string => {
  if (!str) return '';
  return str
    .replace(/ß/g, 'SS')
    .replace(/æ/gi, 'ae')
    .replace(/ø/gi, 'o')
    .replace(/å/gi, 'a')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
};

const UK_MALE_FIRST_NAMES = [
  'James', 'Jack', 'Harry', 'Charlie', 'George', 'Oscar', 'William', 'Noah', 'Alfie', 'Leo',
  'Jacob', 'Archie', 'Henry', 'Joshua', 'Arthur', 'Theo', 'Freddie', 'Mason', 'Isaac', 'Lucas',
  'Alexander', 'Ethan', 'Daniel', 'Joseph', 'Samuel', 'Sebastian', 'David', 'Adam', 'Mohammed', 'Benjamin',
  'Max', 'Harrison', 'Teddy', 'Finley', 'Arlo', 'Edward', 'Jude', 'Louie', 'Tommy', 'Rory',
  'Louis', 'Bobby', 'Elliott', 'Ronnie', 'Harvey', 'Hugo', 'Luca', 'Ollie', 'Toby', 'Zachary',
  'Gabriel', 'Reuben', 'Caleb', 'Logan', 'Dexter', 'Felix', 'Elijah', 'Roman', 'Nathan', 'Austin',
  'Albert', 'Frankie', 'Stanley', 'Brody', 'Seth', 'Liam', 'Oliver', 'Callum', 'Connor', 'Jamie',
  'Kieran', 'Ronan', 'Aidan', 'Luke', 'Matthew', 'Ryan', 'Owen', 'Dylan', 'Jasper', 'Milo',
  'Ezra', 'Rowan', 'Sonny', 'Jesse', 'Reggie', 'Albie', 'Oakley', 'Carter', 'Blake', 'Ellis',
  'Chester', 'Rupert', 'Wilfred', 'Otis', 'Ralph', 'Barnaby', 'Hector', 'Monty', 'Rafferty', 'Caspian',
  'Atticus', 'Orson', 'Kit', 'Jonathan', 'Nicholas', 'Christopher', 'Andrew', 'Peter', 'Simon', 'Timothy',
  'Patrick', 'Dominic', 'Gregory', 'Stephen', 'Mark', 'Paul', 'Richard', 'Charles', 'Philip', 'Anthony',
  'Kenneth', 'Steven', 'Lewis', 'Declan', 'Ewan', 'Fraser', 'Hamish', 'Lachlan', 'Alistair', 'Angus',
  'Innes', 'Struan', 'Brodie', 'Gavin', 'Craig', 'Ross', 'Scott', 'Stuart', 'Gareth', 'Rhys',
  'Ieuan', 'Gethin', 'Bryn', 'Idris', 'Morgan', 'Lloyd', 'Dafydd', 'Sion', 'Cian', 'Niall',
  'Loris', 'Fabian', 'Julian', 'Adrian', 'Tristan', 'Damian', 'Marcus', 'Victor', 'Vincent', 'Christian',
  'Joel', 'Micah', 'Jonah', 'Gideon', 'Asa', 'Zane', 'Cole', 'Wyatt', 'Spencer', 'Preston',
  'Harley', 'Jenson', 'Kian', 'Zack', 'Shaun', 'Dean', 'Bradley', 'Brandon', 'Jaiden', 'Kaleb',
  'Lukas', 'Matteo', 'Nolan', 'Oscar-James', 'Percy', 'Quentin', 'Rufus', 'Sidney', 'Tobias', 'Willem',
  'Benedict', 'Laurence', 'Crispin', 'Giles', 'Miles'
];
const UK_FEMALE_FIRST_NAMES = [
  'Olivia', 'Sophie', 'Emily', 'Amelia', 'Isabella', 'Ava', 'Mia', 'Grace', 'Lily', 'Evie',
  'Freya', 'Florence', 'Daisy', 'Poppy', 'Sienna', 'Ivy', 'Willow', 'Phoebe', 'Evelyn', 'Ella',
  'Rosie', 'Ruby', 'Maya', 'Isabelle', 'Alice', 'Charlotte', 'Jessica', 'Ada', 'Isla', 'Mila',
  'Chloe', 'Hallie', 'Eliza', 'Bonnie', 'Lottie', 'Aria', 'Penelope', 'Aurora', 'Violet', 'Luna',
  'Imogen', 'Eleanor', 'Bella', 'Molly', 'Nancy', 'Thea', 'Lyra', 'Orla', 'Edith', 'Harriet',
  'Georgia', 'Clara', 'Summer', 'Amber', 'Iris', 'Robyn', 'Darcie', 'Hannah', 'Beatrice', 'Holly',
  'Matilda', 'Esme', 'Zara', 'Erin', 'Maisie', 'Abigail', 'Lola', 'Lucy', 'Amelie', 'Mabel',
  'Elsie', 'Delilah', 'Maeve', 'Margot', 'Ayla', 'Niamh', 'Eden', 'Olive', 'Aurelia', 'Cora',
  'Ophelia', 'Wren', 'Cleo', 'Ottilie', 'Clementine', 'Felicity', 'Constance', 'Genevieve', 'Annabelle', 'Arabella',
  'Tabitha', 'Jemima', 'Pippa', 'Tilly', 'Minnie', 'Betsy', 'Effie', 'Nell', 'Polly', 'Sadie',
  'Heidi', 'Lydia', 'Martha', 'Bethany', 'Caitlin', 'Katie', 'Megan', 'Lauren', 'Rachel', 'Rebecca',
  'Victoria', 'Natalie', 'Samantha', 'Alexandra', 'Katherine', 'Elizabeth', 'Margaret', 'Catherine', 'Helen', 'Louise',
  'Fiona', 'Catriona', 'Kirsty', 'Ailsa', 'Morag', 'Rhona', 'Skye', 'Iona', 'Carys', 'Seren',
  'Ffion', 'Eleri', 'Megan-Rose', 'Bronwen', 'Sian', 'Nia', 'Gwen', 'Alys', 'Tamsin', 'Demelza',
  'Yasmin', 'Nadia', 'Layla', 'Amina', 'Fatima', 'Zainab', 'Sara', 'Leah', 'Naomi', 'Ruth',
  'Esther', 'Miriam', 'Zoe', 'Paige', 'Brooke', 'Maddison', 'Lexi', 'Lacey', 'Skylar', 'Harper',
  'Quinn', 'Peyton', 'Avery', 'Emilia', 'Camilla', 'Lucia', 'Elena', 'Stella', 'Astrid', 'Ingrid',
  'Francesca', 'Gabriella', 'Natasha', 'Tatiana', 'Veronica', 'Vanessa', 'Sabrina', 'Melissa', 'Jennifer', 'Gemma'
];
const UK_LAST_NAMES = [
  'Smith', 'Jones', 'Taylor', 'Williams', 'Brown', 'Davies', 'Evans', 'Wilson', 'Thomas', 'Roberts',
  'Johnson', 'Lewis', 'Walker', 'Robinson', 'Wood', 'Thompson', 'White', 'Watson', 'Jackson', 'Wright',
  'Green', 'Harris', 'Cooper', 'King', 'Lee', 'Martin', 'Clarke', 'James', 'Morgan', 'Hughes',
  'Edwards', 'Hill', 'Moore', 'Harrison', 'Scott', 'Young', 'Morris', 'Hall', 'Ward', 'Turner',
  'Carter', 'Phillips', 'Mitchell', 'Adams', 'Campbell', 'Anderson', 'Allen', 'Cook', 'Bailey', 'Parker',
  'Miller', 'Davis', 'Bennett', 'Cox', 'Richardson', 'Howard', 'Marshall', 'Simpson', 'Ellis', 'Foster',
  'Chapman', 'Mason', 'Webb', 'Rogers', 'Hunt', 'Price', 'Bell', 'Shaw', 'Holmes', 'Palmer',
  'Matthews', 'Knight', 'Mills', 'Barnes', 'Pearson', 'Fisher', 'Butler', 'Barker', 'Stevens', 'Jenkins',
  'Dixon', 'Harvey', 'Fletcher', 'Payne', 'Andrews', 'Elliott', 'Reynolds', 'Saunders', 'Ford', 'Pearce',
  'Day', 'Brooks', 'Lawrence', 'West', 'Cole', 'Atkinson', 'Bradley', 'Spencer', 'Gill', 'Dawson',
  'Ball', 'Burton', 'O Brien', 'Watts', 'Rose', 'Booth', 'Perry', 'Ryan', 'Grant', 'Wells',
  'Armstrong', 'Francis', 'Rees', 'Hayes', 'Hart', 'Hudson', 'Newman', 'Barrett', 'Webster', 'Gregory',
  'Carr', 'Lowe', 'Page', 'Marsh', 'Riley', 'Dunn', 'Woods', 'Parsons', 'Berry', 'Stone',
  'Holland', 'Porter', 'Oliver', 'Hussain', 'Reid', 'Williamson', 'Bird', 'Robertson', 'Lane', 'Bates',
  'Kerr', 'Henderson', 'Sinclair', 'MacDonald', 'Stewart', 'Fraser', 'Murray', 'Wallace', 'Cameron', 'Hamilton',
  'Crawford', 'Graham', 'Duncan', 'Ferguson', 'Gordon', 'Mackenzie', 'Johnston', 'Ross', 'Sutherland', 'Gibson',
  'Lloyd', 'Griffiths', 'Owen', 'Price-Rowlands', 'Pritchard', 'Vaughan', 'Howells', 'Bevan', 'Hopkins', 'Bowen',
  'Baxter', 'Thornton', 'Hargreaves', 'Schofield', 'Chadwick', 'Greenwood', 'Walton', 'Preston', 'Blackburn', 'Cartwright'
];

const KENYA_MALE_FIRST_NAMES = [
  'Kiprop', 'Wanjala', 'Juma', 'Kiplagat', 'Kamau', 'Mutua', 'Samuel', 'David', 'Daniel', 'Michael',
  'Emmanuel', 'Joshua', 'Caleb', 'Brian', 'Kevin', 'Moses', 'Peter', 'John', 'Joseph', 'Silas',
  'Ezekiel', 'Gideon', 'Abel', 'Enock', 'Felix', 'Victor', 'Collins', 'Dennis', 'Evans', 'Geoffrey',
  'Hillary', 'Isaac', 'Job', 'Kelvin', 'Lameck', 'Meshack', 'Nelson', 'Oscar', 'Patrick', 'Quentin',
  'Robert', 'Stephen', 'Titus', 'Urbanus', 'Vincent', 'Wilson', 'Xavier', 'Yusuf', 'Zachary', 'Amos',
  'Duncan', 'Edwin', 'Francis', 'Gilbert', 'Haron', 'Ian', 'James', 'Justus', 'Kenneth', 'Linus',
  'Mark', 'Nicholas', 'Philip', 'Reuben', 'Solomon', 'Baraka', 'Kigen', 'Kipchirchir', 'Kiptoo', 'Kimutai',
  'Kipruto', 'Kipkurui', 'Kiplimo', 'Kipngeno', 'Kipkosgei', 'Kipkemoi', 'Kipyegon', 'Cherono', 'Chelimo', 'Birech',
  'Mwangi', 'Njoroge', 'Kariuki', 'Macharia', 'Kimani', 'Githinji', 'Muriithi', 'Muchiri', 'Wachira', 'Maina',
  'Ngugi', 'Ndungu', 'Gitau', 'Thuku', 'Karanja', 'Mbugua', 'Kinyanjui', 'Mwaura', 'Njuguna', 'Waweru',
  'Otieno', 'Ochieng', 'Omondi', 'Odhiambo', 'Onyango', 'Okoth', 'Owino', 'Odongo', 'Oloo', 'Ogola',
  'Ouma', 'Okello', 'Oyugi', 'Orengo', 'Obiero', 'Awuor', 'Wasonga', 'Abuya', 'Amollo', 'Ochola',
  'Wekesa', 'Wafula', 'Simiyu', 'Barasa', 'Makokha', 'Nakhungu', 'Wamalwa', 'Sikuku', 'Masinde', 'Wangila',
  'Muliro', 'Lukoye', 'Shitanda', 'Khalwale', 'Oparanya', 'Wetangula', 'Lusaka', 'Natembeya', 'Ndiema', 'Chesang',
  'Munyao', 'Musyoka', 'Mutiso', 'Mwendwa', 'Nzioka', 'Kyalo', 'Mutinda', 'Makau', 'Muema', 'Mbuvi',
  'Katana', 'Charo', 'Kazungu', 'Baya', 'Kenga', 'Kahindi', 'Masha', 'Chengo', 'Fondo', 'Dzombo',
  'Abdi', 'Hassan', 'Hussein', 'Ali', 'Mohamed', 'Ibrahim', 'Omar', 'Farah', 'Aden', 'Noor',
  'Leparmorijo', 'Ole-Kiyiapi', 'Saitoti', 'Ntimama', 'Lenku', 'Tobiko', 'Sankok', 'Konchellah', 'Lemein', 'Katoo',
  'Boniface', 'Cornelius', 'Cyprian', 'Dalmas', 'Derrick', 'Elijah', 'Festus', 'Fredrick', 'George', 'Godfrey',
  'Humphrey', 'Innocent', 'Japheth', 'Joash', 'Josphat'
];
const KENYA_FEMALE_FIRST_NAMES = [
  'Achieng', 'Moraa', 'Nekesa', 'Sarah', 'Jessica', 'Ruth', 'Naomi', 'Atieno', 'Adhiambo', 'Akoth',
  'Mercy', 'Faith', 'Joy', 'Hope', 'Patience', 'Grace', 'Charity', 'Blessing', 'Esther', 'Mary',
  'Jane', 'Alice', 'Beatrice', 'Catherine', 'Dorothy', 'Elizabeth', 'Florence', 'Gertrude', 'Hellen', 'Irene',
  'Janet', 'Lydia', 'Margaret', 'Nancy', 'Olive', 'Phyllis', 'Rose', 'Stacy', 'Tabitha', 'Ursula',
  'Vivian', 'Winifred', 'Zipporah', 'Brenda', 'Caroline', 'Diana', 'Eunice', 'Fridah', 'Gladys', 'Hilda',
  'Ivy', 'Joan', 'Karen', 'Lucy', 'Maureen', 'Nicole', 'Pamela', 'Salome', 'Teresa', 'Veronica',
  'Violet', 'Wanjiku', 'Wambui', 'Njeri', 'Wangari', 'Nyambura', 'Wanjiru', 'Muthoni', 'Wairimu', 'Waithera',
  'Wangui', 'Nyokabi', 'Waceke', 'Wahu', 'Nduta', 'Ngendo', 'Mumbi', 'Gathoni', 'Kabura', 'Njoki',
  'Anyango', 'Awino', 'Apiyo', 'Adongo', 'Auma', 'Akinyi', 'Awuor', 'Aluoch', 'Amondi', 'Aoko',
  'Chebet', 'Chepkoech', 'Chepngeno', 'Chepkirui', 'Chepkorir', 'Chepngetich', 'Chepkemoi', 'Jepchirchir', 'Jepkosgei', 'Jepkemoi',
  'Jeptoo', 'Jepkoech', 'Jeruto', 'Jerotich', 'Jelimo', 'Jepchumba', 'Cherotich', 'Chelangat', 'Chemutai', 'Chelimo',
  'Naliaka', 'Nanjala', 'Nasimiyu', 'Nafula', 'Nangila', 'Nabwire', 'Nakhumicha', 'Namukasa', 'Nelima', 'Nafuna',
  'Mwende', 'Mutheu', 'Mwikali', 'Ndunge', 'Syokau', 'Wayua', 'Kalee', 'Kavata', 'Kanini', 'Mumbua',
  'Kerubo', 'Kemunto', 'Kwamboka', 'Nyaboke', 'Nyanchama', 'Bochaberi', 'Mongina', 'Gesare', 'Kemuma', 'Bosibori',
  'Kadzo', 'Karembo', 'Mekatilili', 'Chizi', 'Dama', 'Sidi', 'Mapenzi', 'Furaha', 'Neema', 'Zawadi',
  'Halima', 'Amina', 'Fatuma', 'Zainabu', 'Khadija', 'Saida', 'Mariam', 'Asha', 'Mwanahamisi', 'Rehema',
  'Agnes', 'Ann', 'Beryl', 'Celine', 'Cynthia', 'Doreen', 'Edith', 'Evelyn', 'Gloria', 'Harriet',
  'Jacqueline', 'Jemimah', 'Josie', 'Judith', 'Juliet', 'Lilian', 'Linda', 'Loise', 'Marion', 'Mildred',
  'Millicent', 'Miriam', 'Monicah'
];
const KENYA_LAST_NAMES = [
  'Onyango', 'Kariuki', 'Mwangi', 'Otieno', 'Njoroge', 'Maina', 'Kipchumba', 'Ochieng', 'Kamau', 'Karanja',
  'Mutua', 'Musyoka', 'Wambua', 'Kioko', 'Mulei', 'Ndambuki', 'Kilonzo', 'Muthoka', 'Wambui', 'Njeri',
  'Wangari', 'Nyambura', 'Wanjiku', 'Atieno', 'Adhiambo', 'Achieng', 'Anyango', 'Awino', 'Juma', 'Kiplagat',
  'Kiprotich', 'Kipkorir', 'Kipkemboi', 'Kibet', 'Koech', 'Cheruiyot', 'Lagat', 'Tanui', 'Rono', 'Sang',
  'Chepkwony', 'Keter', 'Bett', 'Kirui', 'Kiprono', 'Kipkoech', 'Mutai', 'Korir', 'Kipsang', 'Rotich',
  'Omwamba', 'Wekesa', 'Kimani', 'Macharia', 'Omondi', 'Odhiambo', 'Chebet', 'Wafula', 'Oduor', 'Nyaga',
  'Gichuru', 'Githuku', 'Gitonga', 'Irungu', 'Kagwe', 'Kahiga', 'Kamotho', 'Karimi', 'Kihara', 'Kimemia',
  'Kinuthia', 'Kinyua', 'Kiragu', 'Koigi', 'Kuria', 'Mathenge', 'Mbogo', 'Mburu', 'Michuki', 'Mugambi',
  'Muigai', 'Mungai', 'Munyua', 'Murungi', 'Muturi', 'Mwirigi', 'Ndegwa', 'Ndirangu', 'Ndichu', 'Njeru',
  'Njoka', 'Nyamu', 'Thuo', 'Waititu', 'Wamae', 'Wamugunda', 'Wanyama', 'Waruinge', 'Waweru', 'Gachagua',
  'Okwach', 'Oluoch', 'Omino', 'Ondiek', 'Ongeri', 'Onjiko', 'Opiyo', 'Orwa', 'Osogo', 'Otiende',
  'Ouko', 'Owiti', 'Oyoo', 'Simba', 'Were', 'Nyakiamo', 'Nyong o', 'Mboya', 'Kajwang', 'Jakoyo',
  'Nyamweya', 'Obure', 'Ogembo', 'Ogeto', 'Okemo', 'Ongwae', 'Osoro', 'Arati', 'Manduku', 'Matiangi',
  'Khamisi', 'Mwakwere', 'Mwatela', 'Mwavumo', 'Joho', 'Balala', 'Nassir', 'Bedzimba', 'Mungaro', 'Kingi',
  'Ndeti', 'Ngilu', 'Kibwana', 'Malombe', 'Mutula', 'Kalonzo', 'Ndolo', 'Nzomo', 'Munya', 'Linturi',
  'Kemboi', 'Kosgei', 'Keino', 'Tergat', 'Rudisha', 'Kipchoge', 'Yego', 'Sumgong', 'Kosgei-Biwott', 'Metto',
  'Sudi', 'Murkomen', 'Mandago', 'Buzeki', 'Chepkonga', 'Kositany', 'Kangogo', 'Barchok', 'Chepkwony-Bomet', 'Rutto',
  'Baraza', 'Wakhungu', 'Wangamati', 'Washiali', 'Malala', 'Savula', 'Nabulindo', 'Otuoma', 'Barasa-Busia', 'Ababu'
];

const GERMANY_MALE_FIRST_NAMES = [
  'Lukas', 'Leon', 'Luca', 'Finn', 'Elias', 'Jonas', 'Luis', 'Liam', 'Felix', 'Ben',
  'Noah', 'Maximilian', 'Paul', 'Alexander', 'Julian', 'Matteo', 'Theo', 'Karl', 'Otto', 'Erik',
  'Jan', 'Niklas', 'Tim', 'Tom', 'David', 'Simon', 'Fabian', 'Sebastian', 'Philipp', 'Moritz',
  'Jakob', 'Anton', 'Emil', 'Oskar', 'Henry', 'Milo', 'Levi', 'Samuel', 'Rafael', 'Aaron',
  'Marius', 'Vincent', 'Konrad', 'Friedrich', 'Wilhelm', 'Ludwig', 'Hans', 'Gustav', 'Bruno', 'Valentin',
  'Benjamin', 'Christopher', 'Dominic', 'Florian', 'Jannik', 'Kilian', 'Linus', 'Marcel', 'Pascal', 'Yannick',
  'Adrian', 'Benedikt', 'Constantin', 'Lennard', 'Tobias', 'Christian', 'Daniel', 'Dennis', 'Johannes', 'Jonathan',
  'Julius', 'Kevin', 'Lasse', 'Leander', 'Lenny', 'Leonard', 'Keno', 'Malte', 'Manuel', 'Marco',
  'Markus', 'Martin', 'Marvin', 'Mathis', 'Mats', 'Matthias', 'Max', 'Mika', 'Milan', 'Nils',
  'Ole', 'Oliver', 'Patrick', 'Pepe', 'Peter', 'Quirin', 'Richard', 'Robin', 'Roman', 'Sascha',
  'Stefan', 'Steffen', 'Sven', 'Thilo', 'Till', 'Timo', 'Toni', 'Torben', 'Ulrich', 'Uwe',
  'Viktor', 'Xaver', 'Yannis', 'Hannes', 'Henning', 'Hendrik', 'Hauke', 'Fiete', 'Bosse', 'Tjark',
  'Jonte', 'Joris', 'Kian', 'Lian', 'Marlon', 'Mattis', 'Michel', 'Neo', 'Nick', 'Nico',
  'Noel', 'Piet', 'Ruben', 'Sami', 'Silas', 'Thore', 'Titus', 'Veit', 'Willi', 'Alois',
  'Armin', 'Bastian', 'Bernd', 'Bjarne', 'Carsten', 'Claus', 'Clemens', 'Cord', 'Detlef', 'Dieter',
  'Dirk', 'Eberhard', 'Eckhard', 'Egon', 'Eike', 'Elmar', 'Engelbert', 'Enno', 'Ernst', 'Erwin',
  'Eugen', 'Falk', 'Ferdinand', 'Franz', 'Friedhelm', 'Georg', 'Gerd', 'Gerhard', 'Gernot', 'Gotz',
  'Gregor', 'Gunter', 'Gunther', 'Harald', 'Hartmut', 'Heiko', 'Heinrich', 'Heinz', 'Helmut', 'Herbert',
  'Hermann', 'Holger', 'Horst', 'Hubert', 'Hugo', 'Ingo', 'Jens', 'Joachim', 'Jochen', 'Jorg',
  'Jurgen', 'Kai', 'Karsten', 'Kaspar', 'Klaas'
];
const GERMANY_FEMALE_FIRST_NAMES = [
  'Mia', 'Emma', 'Sofia', 'Hannah', 'Emilia', 'Anna', 'Marie', 'Mila', 'Lina', 'Lea',
  'Leni', 'Clara', 'Luisa', 'Maja', 'Frieda', 'Charlotte', 'Johanna', 'Paula', 'Laura', 'Julia',
  'Sarah', 'Lisa', 'Elena', 'Amelie', 'Sophie', 'Lara', 'Nele', 'Ida', 'Greta', 'Mathilda',
  'Ella', 'Marlene', 'Romy', 'Lia', 'Lotta', 'Pia', 'Alina', 'Mira', 'Nora', 'Theresa',
  'Viktoria', 'Helena', 'Isabel', 'Anni', 'Klara', 'Mina', 'Thea', 'Edda', 'Alma', 'Antonia',
  'Annika', 'Carlotta', 'Franziska', 'Jasmin', 'Katharina', 'Miriam', 'Stella', 'Valerie', 'Teresa', 'Ronja',
  'Adele', 'Alexandra', 'Alicia', 'Amalia', 'Anastasia', 'Andrea', 'Angela', 'Angelika', 'Anja', 'Anke',
  'Annabel', 'Anne', 'Anneliese', 'Annett', 'Antje', 'Astrid', 'Aurelia', 'Barbara', 'Beate', 'Bianca',
  'Birgit', 'Brigitte', 'Britta', 'Carina', 'Carla', 'Carmen', 'Carolin', 'Caroline', 'Celina', 'Chiara',
  'Christa', 'Christiane', 'Christina', 'Christine', 'Claudia', 'Cornelia', 'Dagmar', 'Daniela', 'Daria', 'Diana',
  'Dora', 'Doris', 'Dorothea', 'Edith', 'Eleonore', 'Elisa', 'Elisabeth', 'Elke', 'Ellen', 'Elsa',
  'Elvira', 'Emmi', 'Erika', 'Erna', 'Esther', 'Eva', 'Evelyn', 'Fabienne', 'Felicitas', 'Finja',
  'Fiona', 'Florentine', 'Franka', 'Frauke', 'Frederike', 'Freya', 'Gabriele', 'Gerda', 'Gertrud', 'Gesine',
  'Gina', 'Gisela', 'Gudrun', 'Hanna', 'Hannelore', 'Hedwig', 'Heidi', 'Heike', 'Helen', 'Helene',
  'Helga', 'Henrike', 'Herta', 'Hilde', 'Hildegard', 'Ilona', 'Ilse', 'Imke', 'Ina', 'Ines',
  'Inga', 'Inge', 'Ingeborg', 'Ingrid', 'Irene', 'Iris', 'Irma', 'Irmgard', 'Isabella', 'Isabelle',
  'Ivonne', 'Jacqueline', 'Jana', 'Janina', 'Janine', 'Janna', 'Jette', 'Joana', 'Josefine', 'Josephine',
  'Judith', 'Jule', 'Juliane', 'Jutta', 'Kaja', 'Karin', 'Katarina', 'Karina', 'Karla', 'Karoline'
];
const GERMANY_LAST_NAMES = [
  'Muller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Meyer', 'Wagner', 'Becker', 'Schulz', 'Hoffmann',
  'Schafer', 'Koch', 'Bauer', 'Richter', 'Klein', 'Wolf', 'Schroder', 'Neumann', 'Schwarz', 'Zimmermann',
  'Braun', 'Kruger', 'Hofmann', 'Hartmann', 'Lange', 'Schmitt', 'Werner', 'Krause', 'Meier', 'Schmid',
  'Schulze', 'Maier', 'Kohler', 'Herrmann', 'Konig', 'Walter', 'Mayer', 'Huber', 'Kaiser', 'Fuchs',
  'Peters', 'Lang', 'Scholz', 'Moller', 'Weiss', 'Jung', 'Hahn', 'Schubert', 'Vogel', 'Friedrich',
  'Keller', 'Gunther', 'Frank', 'Berger', 'Roth', 'Lorenz', 'Ludwig', 'Franke', 'Albrecht', 'Schuster',
  'Simon', 'Bohm', 'Winter', 'Kraus', 'Martin', 'Schumacher', 'Kramer', 'Vogt', 'Stein', 'Jager',
  'Otto', 'Sommer', 'Gross', 'Seidel', 'Heinrich', 'Brandt', 'Haas', 'Schreiber', 'Graf', 'Schulte',
  'Dietrich', 'Ziegler', 'Kuhn', 'Kuhnert', 'Pohl', 'Engel', 'Horn', 'Busch', 'Bergmann', 'Thomas',
  'Voigt', 'Sauer', 'Arnold', 'Wolff', 'Pfeiffer', 'Linder', 'Beyer', 'Seifert', 'Hubner', 'Lindner',
  'Kramer-Sud', 'Kramer-Nord', 'Winkler', 'Lenz', 'Ritter', 'Kaufmann', 'Bock', 'Thiel', 'Geiger', 'Krebs',
  'Barth', 'Arndt', 'Gotz', 'Kraft', 'Marquardt', 'Bottcher', 'Gorski', 'Kunze', 'Reuter', 'Fiedler',
  'Schutz', 'Bauermeister', 'Doring', 'Eckert', 'Ehlers', 'Engelhardt', 'Fink', 'Fleischer', 'Forster', 'Freitag',
  'Fricke', 'Gabriel', 'Gebhardt', 'Gehrke', 'Gerlach', 'Glaser', 'Grimm', 'Gruber', 'Gundlach', 'Hagen',
  'Hamann', 'Hartel', 'Heinemann', 'Hennig', 'Hesse', 'Hirsch', 'Hinz', 'Hoppe', 'Hummel', 'Jahn',
  'Jansen', 'Jordan', 'Jurgens', 'Kasten', 'Keil', 'Kern', 'Kirchner', 'Klinge', 'Klose', 'Knoll',
  'Kock', 'Kolb', 'Kopp', 'Korner', 'Korte', 'Kuhne', 'Kunz', 'Kurz', 'Lauer', 'Lechner',
  'Lehmann', 'Lemke', 'Loffler', 'Lohmann', 'Lutz', 'Mader', 'Mahl', 'Mandel', 'Marx', 'Maurer'
];

const AUSTRALIA_MALE_FIRST_NAMES = [
  'Oliver', 'William', 'Noah', 'Jack', 'Henry', 'Leo', 'Lucas', 'Thomas', 'Hudson', 'Charlie',
  'James', 'Archer', 'Levi', 'Cooper', 'Harrison', 'Max', 'Oscar', 'Hunter', 'Mason', 'Harvey',
  'Theo', 'Arlo', 'Xavier', 'Sebastian', 'Liam', 'Alexander', 'Ethan', 'Hugo', 'Louis', 'Finn',
  'Samuel', 'Isaac', 'George', 'Arthur', 'Edward', 'Felix', 'Jasper', 'Jude', 'Lachlan', 'Hamish',
  'Angus', 'Flynn', 'Darcy', 'Banjo', 'Riley', 'Blake', 'Toby', 'Ryan', 'Luke', 'Bodhi',
  'Caleb', 'Connor', 'Eli', 'Jordan', 'Kobe', 'Lincoln', 'Nate', 'Owen', 'Patrick', 'Zachary',
  'Asher', 'Brodie', 'Calvin', 'Declan', 'Fletcher', 'Austin', 'Beau', 'Benjamin', 'Billy', 'Bradley',
  'Brandon', 'Byron', 'Callum', 'Cameron', 'Carter', 'Chase', 'Christian', 'Christopher', 'Cody', 'Cohen',
  'Cole', 'Corey', 'Damon', 'Daniel', 'David', 'Dean', 'Dominic', 'Dylan', 'Elijah', 'Ezekiel',
  'Ezra', 'Finley', 'Frankie', 'Fraser', 'Gabriel', 'Gareth', 'Glenn', 'Grant', 'Grayson', 'Heath',
  'Hendrix', 'Hugh', 'Jackson', 'Jacob', 'Jai', 'Jake', 'Jameson', 'Jarrod', 'Jason', 'Jaxon',
  'Jayden', 'Jed', 'Jensen', 'Jeremy', 'Jesse', 'Jett', 'Joel', 'John', 'Jonah', 'Jonathan',
  'Joseph', 'Joshua', 'Julian', 'Kai', 'Kaiden', 'Kane', 'Kayden', 'Kieran', 'Koa', 'Kody',
  'Kurt', 'Kyle', 'Kylo', 'Lawson', 'Lennox', 'Leon', 'Lewis', 'Logan', 'Louie', 'Luca',
  'Luka', 'Mack', 'Mackenzie', 'Maddox', 'Marcus', 'Mark', 'Mathew', 'Matthew', 'Maverick', 'Micah',
  'Michael', 'Milo', 'Mitchell', 'Morgan', 'Myles', 'Nathan', 'Nathaniel', 'Nicholas', 'Nixon', 'Nolan',
  'Oakley', 'Ollie', 'Otis', 'Parker', 'Paul', 'Peter', 'Phoenix', 'Preston', 'Quinn', 'Rafferty',
  'Raymond', 'Reece', 'Reid', 'Remy', 'Reuben', 'Rhys', 'Richard', 'River', 'Robert', 'Rocco',
  'Roman', 'Ronan', 'Rory', 'Rowan', 'Roy', 'Ruben', 'Ryder', 'Sam', 'Scott', 'Sean',
  'Seth', 'Shane', 'Shaun', 'Simon', 'Sonny'
];
const AUSTRALIA_FEMALE_FIRST_NAMES = [
  'Charlotte', 'Amelia', 'Olivia', 'Isla', 'Mia', 'Ava', 'Grace', 'Willow', 'Harper', 'Chloe',
  'Isabella', 'Sophie', 'Ivy', 'Ruby', 'Evie', 'Lily', 'Ella', 'Sienna', 'Zoe', 'Alice',
  'Matilda', 'Florence', 'Daisy', 'Poppy', 'Phoebe', 'Evelyn', 'Aria', 'Penelope', 'Luna', 'Mila',
  'Freya', 'Elsie', 'Hazel', 'Billie', 'Bonnie', 'Lottie', 'Piper', 'Frankie', 'Imogen', 'Eleanor',
  'Maya', 'Audrey', 'Scarlett', 'Layla', 'Georgia', 'Indiana', 'Savannah', 'Summer', 'Zara', 'Molly',
  'Abigail', 'Alexis', 'Eden', 'Hannah', 'Mackenzie', 'Olive', 'Paige', 'Stella', 'Violet', 'Gemma',
  'Ada', 'Addison', 'Adelaide', 'Adele', 'Airlie', 'Alana', 'Alannah', 'Alexandra', 'Alia', 'Alyssa',
  'Amber', 'Amelie', 'Amy', 'Anastasia', 'Angelina', 'Annabelle', 'Annalise', 'Arabella', 'Ariana', 'Ashleigh',
  'Ashley', 'Astrid', 'Aubrey', 'Aurelia', 'Aurora', 'Autumn', 'Ayla', 'Beatrice', 'Bella', 'Bethany',
  'Bianca', 'Brianna', 'Bridget', 'Brooke', 'Brooklyn', 'Caitlin', 'Camilla', 'Cara', 'Casey', 'Cassidy',
  'Catherine', 'Charli', 'Chelsea', 'Claire', 'Clara', 'Clementine', 'Cleo', 'Cora', 'Courtney', 'Dakota',
  'Dana', 'Danielle', 'Darcie', 'Delilah', 'Demi', 'Diana', 'Eliza', 'Elizabeth', 'Elke', 'Elle',
  'Ellie', 'Eloise', 'Emerson', 'Emilia', 'Emily', 'Emma', 'Erin', 'Esme', 'Esther', 'Eva',
  'Eve', 'Everly', 'Faith', 'Felicity', 'Fiona', 'Gabriella', 'Genevieve', 'Georgina', 'Giselle', 'Greta',
  'Hallie', 'Harlow', 'Harmony', 'Harriet', 'Hayley', 'Heidi', 'Helen', 'Helena', 'Holly', 'Hope',
  'India', 'Indie', 'Iris', 'Isabel', 'Isabelle', 'Jacqueline', 'Jade', 'Jaime', 'Jasmine', 'Jayda',
  'Jemima', 'Jenna', 'Jennifer', 'Jessica', 'Joanna', 'Jocelyn', 'Jordan', 'Josephine', 'Josie', 'Julia',
  'Juliet', 'Kaitlyn', 'Kara', 'Kate', 'Katherine', 'Kayla', 'Keira', 'Kelsey', 'Kendra', 'Kiara'
];
const AUSTRALIA_LAST_NAMES = [
  'Smith', 'Jones', 'Williams', 'Brown', 'Wilson', 'Taylor', 'Johnson', 'White', 'Anderson', 'Thompson',
  'Walker', 'Robinson', 'Kelly', 'King', 'Davis', 'Wright', 'Evans', 'Roberts', 'Green', 'Hall',
  'Wood', 'Harris', 'Clarke', 'Miller', 'Martin', 'Hughes', 'Lewis', 'Campbell', 'Moore', 'Scott',
  'Young', 'Adams', 'Mitchell', 'Allen', 'Lee', 'Watson', 'Cooper', 'Morgan', 'James', 'Harrison',
  'Ward', 'Edwards', 'Morris', 'Turner', 'Carter', 'Phillips', 'Parker', 'Collins', 'Cook', 'Murphy',
  'Baker', 'Bennett', 'Cox', 'Graham', 'Marshall', 'Murray', 'Stewart', 'Walsh', 'Gibson', 'Ellis',
  'Richards', 'Johnston', 'Rogers', 'Gray', 'Simmonds', 'Simpson', 'Palmer', 'Matthews', 'Webb', 'Shaw',
  'Hamilton', 'Mills', 'Hunt', 'Barnes', 'Pearce', 'Butler', 'Foster', 'Bell', 'Holmes', 'Ryan',
  'Knight', 'McDonald', 'Mason', 'Chapman', 'Saunders', 'Kennedy', 'O Brien', 'Barker', 'Fisher', 'Stevens',
  'Dawson', 'May', 'Davidson', 'Fletcher', 'Payne', 'Fox', 'Andrews', 'Brooks', 'Pearson', 'Dixon',
  'Harvey', 'Grant', 'Gordon', 'MacDonald', 'Armstrong', 'Rose', 'Carr', 'Elliott', 'Ford', 'West',
  'Reid', 'Reynolds', 'Hunter', 'Cole', 'Crawford', 'Robertson', 'Lawrence', 'Duncan', 'Burns', 'Woods',
  'Howard', 'Wallace', 'Spencer', 'Stone', 'Boyd', 'Porter', 'Atkinson', 'Russell', 'Sutherland', 'Dunn',
  'Day', 'Berry', 'Stephens', 'Kerr', 'Ferguson', 'Black', 'Sinclair', 'Bradley', 'Lane', 'Gill',
  'Hart', 'Booth', 'Webster', 'Wells', 'Cameron', 'Griffin', 'O Connor', 'Cunningham', 'Barrett', 'Byrne',
  'McKenzie', 'Francis', 'Alexander', 'Cross', 'Hayes', 'Mann', 'Sutton', 'Patterson', 'Warren', 'Bates',
  'O Neill', 'Nicholson', 'Fleming', 'Perkins', 'Burgess', 'Morrison', 'Douglas', 'Doherty', 'Newman', 'Barton',
  'Marsh', 'Giles', 'Lawson', 'Hancock', 'Tait', 'MacKenzie-Ross', 'Bradshaw', 'Kavanagh', 'Donovan', 'Gallagher'
];

const US_MALE_FIRST_NAMES = [
  'Liam', 'Noah', 'Oliver', 'James', 'Elijah', 'William', 'Henry', 'Lucas', 'Benjamin', 'Theodore',
  'Mateo', 'Levi', 'Sebastian', 'Daniel', 'Jack', 'Wyatt', 'Owen', 'Asher', 'Christopher', 'Julian',
  'Hudson', 'Grayson', 'Isaac', 'Maverick', 'Gabriel', 'Carter', 'Anthony', 'Dylan', 'Leo', 'Lincoln',
  'Jaxon', 'Ezra', 'Thomas', 'Charles', 'Miles', 'Josiah', 'Isaiah', 'Andrew', 'Elias', 'Joshua',
  'Nathan', 'Caleb', 'Ryan', 'Adrian', 'Nolan', 'Christian', 'Aaron', 'Cameron', 'Ezekiel', 'Colton',
  'Eli', 'Landon', 'Jonathan', 'Robert', 'Nicholas', 'Jeremiah', 'Angel', 'Connor', 'Dominic', 'Austin',
  'Ian', 'Brandon', 'Jordan', 'Tyler', 'Hunter', 'Adam', 'Aiden', 'Alex', 'Alexander', 'Amir',
  'Andres', 'Antonio', 'Arthur', 'Ashton', 'Atlas', 'August', 'Axel', 'Beau', 'Beckett', 'Bennett',
  'Bentley', 'Blake', 'Brady', 'Braxton', 'Brayden', 'Brody', 'Brooks', 'Bryce', 'Bryson', 'Caden',
  'Calvin', 'Camden', 'Carlos', 'Carson', 'Cayden', 'Chase', 'Cole', 'Colin', 'Colt', 'Cooper',
  'Damian', 'David', 'Dawson', 'Dean', 'Declan', 'Derek', 'Devin', 'Diego', 'Donovan', 'Easton',
  'Edward', 'Elliot', 'Elliott', 'Emiliano', 'Emmett', 'Enzo', 'Eric', 'Ethan', 'Evan', 'Everett',
  'Felix', 'Finn', 'Finley', 'Gael', 'Gavin', 'George', 'Giovanni', 'Graham', 'Grant', 'Griffin',
  'Harrison', 'Hayden', 'Holden', 'Israel', 'Ivan', 'Jace', 'Jackson', 'Jacob', 'Jade', 'Jaden',
  'Jake', 'Jameson', 'Jason', 'Jasper', 'Javier', 'Jayce', 'Jayden', 'Jaxson', 'Jeremy', 'Jesse',
  'Jesus', 'Joel', 'John', 'Jonah', 'Jorge', 'Jose', 'Joseph', 'Juan', 'Judah', 'Jude',
  'Justin', 'Kaden', 'Kai', 'Kaiden', 'Kaleb', 'Kayden', 'Kenneth', 'Kevin', 'King', 'Kingston',
  'Knox', 'Kobe', 'Kyler', 'Kyrie', 'Legend', 'Leon', 'Leonardo', 'Lorenzo', 'Louis', 'Luca',
  'Luis', 'Luka', 'Lukas', 'Luke', 'Maddox', 'Malachi', 'Malik', 'Marcus', 'Mark', 'Martin',
  'Mason', 'Matias', 'Matteo', 'Matthew', 'Max'
];
const US_FEMALE_FIRST_NAMES = [
  'Olivia', 'Emma', 'Charlotte', 'Amelia', 'Sophia', 'Mia', 'Isabella', 'Ava', 'Evelyn', 'Luna',
  'Harper', 'Sofia', 'Scarlett', 'Elizabeth', 'Eleanor', 'Emily', 'Chloe', 'Mila', 'Violet', 'Penelope',
  'Gianna', 'Aria', 'Abigail', 'Ella', 'Avery', 'Hazel', 'Nora', 'Layla', 'Lily', 'Aurora',
  'Nova', 'Ellie', 'Madison', 'Grace', 'Isla', 'Willow', 'Zoe', 'Riley', 'Stella', 'Eliana',
  'Ivy', 'Victoria', 'Maya', 'Natalie', 'Naomi', 'Elena', 'Sarah', 'Ariana', 'Allison', 'Gabriella',
  'Alice', 'Madelyn', 'Autumn', 'Paisley', 'Ruby', 'Piper', 'Claire', 'Skylar', 'Kinsley', 'Hailey',
  'Aaliyah', 'Adalyn', 'Adalynn', 'Addison', 'Adeline', 'Adriana', 'Alaia', 'Alaina', 'Alana', 'Alexa',
  'Alexandra', 'Alexis', 'Alina', 'Aliyah', 'Alyssa', 'Amara', 'Amaya', 'Amber', 'Amina', 'Amy',
  'Ana', 'Anastasia', 'Andrea', 'Angela', 'Angelina', 'Anna', 'Annabelle', 'Arabella', 'Arianna', 'Ariel',
  'Arya', 'Ashley', 'Aspen', 'Athena', 'Aubree', 'Aubrey', 'Audrey', 'Ayla', 'Bailey', 'Bella',
  'Blakely', 'Brianna', 'Brielle', 'Brooke', 'Brooklyn', 'Brynlee', 'Callie', 'Camila', 'Camille', 'Caroline',
  'Catalina', 'Catherine', 'Cecilia', 'Celeste', 'Charlie', 'Cora', 'Daisy', 'Dakota', 'Daleyza', 'Daniela',
  'Delaney', 'Delilah', 'Diana', 'Eden', 'Eliza', 'Eloise', 'Elsie', 'Emerson', 'Emersyn', 'Emery',
  'Emilia', 'Esther', 'Eva', 'Evangeline', 'Everleigh', 'Everly', 'Faith', 'Fatima', 'Finley', 'Fiona',
  'Freya', 'Gabrielle', 'Gemma', 'Genesis', 'Genevieve', 'Georgia', 'Giselle', 'Gracie', 'Hadley', 'Hallie',
  'Hannah', 'Harlow', 'Harmony', 'Hattie', 'Haven', 'Hayden', 'Heidi', 'Helen', 'Hope', 'Iris',
  'Isabel', 'Isabelle', 'Jacqueline', 'Jade', 'Jane', 'Jasmine', 'Jayla', 'Jennifer', 'Jessica', 'Joanna',
  'Jocelyn', 'Jordyn', 'Josephine', 'Journee', 'Journey', 'Julia', 'Juliana', 'Julianna', 'Juliet', 'Juliette'
];
const US_LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
  'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
  'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts',
  'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker', 'Cruz', 'Edwards', 'Collins', 'Stewart',
  'Morris', 'Morales', 'Murphy', 'Cook', 'Rogers', 'Gutierrez', 'Ortiz', 'Morgan', 'Cooper', 'Peterson',
  'Bailey', 'Reed', 'Kelly', 'Howard', 'Ramos', 'Kim', 'Cox', 'Ward', 'Richardson', 'Watson',
  'Brooks', 'Chavez', 'Wood', 'James', 'Bennett', 'Gray', 'Mendoza', 'Ruiz', 'Hughes', 'Price',
  'Alvarez', 'Castillo', 'Sanders', 'Patel', 'Myers', 'Long', 'Ross', 'Foster', 'Jimenez', 'Powell',
  'Jenkins', 'Perry', 'Russell', 'Sullivan', 'Bell', 'Coleman', 'Butler', 'Henderson', 'Barnes', 'Gonzales',
  'Fisher', 'Vasquez', 'Simmons', 'Romero', 'Jordan', 'Patterson', 'Alexander', 'Hamilton', 'Graham', 'Reynolds',
  'Griffin', 'Wallace', 'Moreno', 'West', 'Cole', 'Hayes', 'Bryant', 'Herrera', 'Gibson', 'Ellis',
  'Tran', 'Medina', 'Aguilar', 'Stevens', 'Murray', 'Ford', 'Castro', 'Marshall', 'Owens', 'Harrison',
  'Fernandez', 'McDonald', 'Woods', 'Washington', 'Kennedy', 'Wells', 'Vargas', 'Henry', 'Chen', 'Freeman',
  'Webb', 'Tucker', 'Guzman', 'Burns', 'Crawford', 'Olson', 'Simpson', 'Porter', 'Hunter', 'Gordon',
  'Mendez', 'Silva', 'Shaw', 'Snyder', 'Mason', 'Dixon', 'Munoz', 'Hunt', 'Hicks', 'Holmes',
  'Palmer', 'Wagner', 'Black', 'Robertson', 'Boyd', 'Rose', 'Stone', 'Salazar', 'Fox', 'Warren'
];

const CANADA_MALE_FIRST_NAMES = [
  'Liam', 'Noah', 'Oliver', 'Lucas', 'William', 'Leo', 'Benjamin', 'Theodore', 'Jack', 'Henry',
  'James', 'Ethan', 'Owen', 'Jackson', 'Logan', 'Mason', 'Nathan', 'Jacob', 'Alexander', 'Daniel',
  'Gabriel', 'Caleb', 'Samuel', 'Felix', 'Hudson', 'Thomas', 'Xavier', 'Isaac', 'Dylan', 'Carter',
  'Wyatt', 'Ryan', 'Anthony', 'David', 'Joseph', 'Hunter', 'Luke', 'Eli', 'Connor', 'Nolan',
  'Max', 'Charles', 'Grayson', 'Adam', 'Zachary', 'Nicolas', 'Tristan', 'Antoine', 'Alexis', 'Justin',
  'Etienne', 'Simon', 'Matthieu', 'Alexandre', 'Cedric', 'Aiden', 'Aaron', 'Adrian', 'Arthur', 'Asher',
  'Austin', 'Axel', 'Beau', 'Beckett', 'Bennett', 'Blake', 'Benoit', 'Brent', 'Brody', 'Bryce',
  'Callum', 'Calvin', 'Cameron', 'Carson', 'Chase', 'Christian', 'Christopher', 'Cole', 'Colin', 'Colton',
  'Cooper', 'Damien', 'Declan', 'Dominic', 'Edouard', 'Elias', 'Elliot', 'Emile', 'Emmett', 'Eric',
  'Evan', 'Ezekiel', 'Ezra', 'Fabien', 'Finley', 'Finn', 'Francis', 'Francois', 'Gael', 'Gavin',
  'George', 'Gilles', 'Graham', 'Grant', 'Gregory', 'Guillaume', 'Harrison', 'Hayden', 'Henri', 'Hugo',
  'Ian', 'Isaiah', 'Ivan', 'Jace', 'Jade', 'Jake', 'Jasper', 'Jaxon', 'Jayden', 'Jean',
  'Jean-Luc', 'Jean-Philippe', 'Jeremie', 'Jeremy', 'Jesse', 'Joel', 'John', 'Jonah', 'Jonathan', 'Jordan',
  'Joshua', 'Jude', 'Julien', 'Kai', 'Kaiden', 'Kayden', 'Kevin', 'Kieran', 'Kyle', 'Landon',
  'Laurent', 'Leandre', 'Leon', 'Levi', 'Lincoln', 'Loic', 'Louis', 'Luca', 'Ludovic', 'Luka',
  'Malik', 'Marc', 'Marc-Andre', 'Marcus', 'Mark', 'Martin', 'Mateo', 'Matheo', 'Mathias', 'Mathieu',
  'Matteo', 'Matthew', 'Maxime', 'Maverick', 'Michael'
];
const CANADA_FEMALE_FIRST_NAMES = [
  'Olivia', 'Emma', 'Charlotte', 'Amelia', 'Sophia', 'Mia', 'Isabella', 'Ava', 'Evelyn', 'Luna',
  'Harper', 'Chloe', 'Mila', 'Abigail', 'Emily', 'Elizabeth', 'Eleanor', 'Sofia', 'Scarlett', 'Aria',
  'Grace', 'Ella', 'Avery', 'Lily', 'Hannah', 'Maya', 'Zoe', 'Florence', 'Rose', 'Clara',
  'Alice', 'Beatrice', 'Audrey', 'Victoria', 'Sarah', 'Charlie', 'Rosalie', 'Lea', 'Juliette', 'Ophelie',
  'Camille', 'Annabelle', 'Laurie', 'Maeva', 'Oceane', 'Delphine', 'Jade', 'Gabrielle', 'Mathilde', 'Alicia',
  'Evelyne', 'Raphaelle', 'Arianne', 'Megan', 'Mylene', 'Addison', 'Adeline', 'Adele', 'Alana', 'Alexandra',
  'Alexia', 'Alexis', 'Alina', 'Allison', 'Alyssa', 'Amelie', 'Amy', 'Anais', 'Andrea', 'Angela',
  'Anna', 'Anne-Marie', 'Ariana', 'Arielle', 'Ashley', 'Astrid', 'Aubrey', 'Aurelie', 'Aurora', 'Autumn',
  'Ayla', 'Bella', 'Bianca', 'Brianna', 'Brielle', 'Brooke', 'Brooklyn', 'Caitlin', 'Callie', 'Cara',
  'Carole', 'Caroline', 'Cassandra', 'Catherine', 'Cecilia', 'Celeste', 'Chantal', 'Claire', 'Clementine', 'Coralie',
  'Corinne', 'Daisy', 'Dakota', 'Danielle', 'Daphne', 'Delilah', 'Diana', 'Eden', 'Eliana', 'Eliane',
  'Elisa', 'Elise', 'Eliza', 'Ella-Rose', 'Ellie', 'Eloise', 'Elsa', 'Elsie', 'Emilie', 'Emmanuelle',
  'Erin', 'Esme', 'Esther', 'Eva', 'Evangeline', 'Eve', 'Everly', 'Faith', 'Felicity', 'Fiona',
  'Flavie', 'Freya', 'Gabriella', 'Gemma', 'Genevieve', 'Georgia', 'Giselle', 'Hailey', 'Hallie', 'Harlow',
  'Hazel', 'Heidi', 'Helen', 'Helena', 'Helene', 'Holly', 'Hope', 'Iris', 'Isabel', 'Isabelle',
  'Isla', 'Ivy', 'Jacqueline', 'Jasmine', 'Jeanne', 'Jenna', 'Jennifer', 'Jessica', 'Joannie', 'Jocelyn',
  'Josephine', 'Julia', 'Julie', 'Juliana', 'Justine'
];
const CANADA_LAST_NAMES = [
  'Smith', 'Brown', 'Wilson', 'Taylor', 'Campbell', 'Anderson', 'Thompson', 'Johnson', 'MacDonald', 'White',
  'Martin', 'Miller', 'Davis', 'Jones', 'Williams', 'Tremblay', 'Gagnon', 'Roy', 'Cote', 'Bouchard',
  'Gauthier', 'Morin', 'Lavoie', 'Fortin', 'Gagne', 'Pelletier', 'Belanger', 'Levesque', 'Bergeron', 'Leblanc',
  'Paquette', 'Giroux', 'Simard', 'Ouellet', 'Caron', 'Beaulieu', 'Cloutier', 'Desjardins', 'Bedard', 'Fournier',
  'Lapointe', 'Nadeau', 'Perreault', 'Savard', 'St-Pierre', 'Hebert', 'Landry', 'Cormier', 'Arsenault', 'Lefebvre',
  'Boudreau', 'Thibault', 'Gaudreault', 'Lemieux', 'Marcoux', 'Lee', 'Scott', 'Stewart', 'Moore', 'Clark',
  'Robinson', 'Walker', 'Young', 'King', 'Wright', 'Baker', 'Hall', 'Allen', 'Adams', 'Mitchell',
  'Phillips', 'Evans', 'Turner', 'Parker', 'Collins', 'Edwards', 'Morris', 'Murphy', 'Cook', 'Rogers',
  'Morgan', 'Cooper', 'Peterson', 'Bailey', 'Reed', 'Kelly', 'Howard', 'Ward', 'Watson', 'Brooks',
  'Wood', 'James', 'Bennett', 'Gray', 'Hughes', 'Price', 'Sanders', 'Ross', 'Foster', 'Powell',
  'Poirier', 'Girard', 'Boucher', 'Boivin', 'Poulin', 'Paradis', 'Blais', 'Martel', 'Dupuis', 'Turcotte',
  'Lachance', 'Richard', 'Mercier', 'Gosselin', 'Rousseau', 'Lessard', 'Couture', 'Raymond', 'Demers', 'Proulx',
  'Guay', 'Dufour', 'Hamel', 'Berube', 'Renaud', 'Allard', 'Lalonde', 'Tardif', 'Lepage', 'Tessier',
  'Lemay', 'Langlois', 'Archambault', 'Vachon', 'Audet', 'Charest', 'Bilodeau', 'Charbonneau', 'Dion', 'Cyr',
  'Plante', 'Fontaine', 'Picard', 'Gervais', 'Masson', 'Marchand', 'Trottier', 'Bolduc', 'Gingras', 'Beaudoin',
  'MacLeod', 'MacKenzie', 'Fraser', 'Murray', 'Robertson', 'Graham', 'Johnston', 'Cameron', 'Hamilton', 'Ross-MacMillan',
  'Sinclair', 'Morrison', 'Kerr', 'Ferguson', 'Wallace'
];

const FRANCE_MALE_FIRST_NAMES = [
  'Thomas', 'Lucas', 'Leo', 'Gabriel', 'Timeo', 'Hugo', 'Arthur', 'Louis', 'Nathan', 'Raphael',
  'Mael', 'Enzo', 'Adam', 'Liam', 'Ethan', 'Noah', 'Jules', 'Paul', 'Mohamed', 'Gabin',
  'Sacha', 'Marius', 'Axel', 'Victor', 'Clement', 'Baptiste', 'Maxime', 'Antoine', 'Valentin', 'Alexis',
  'Benjamin', 'Damien', 'Etienne', 'Florian', 'Guillaume', 'Julien', 'Laurent', 'Nicolas', 'Olivier', 'Pierre',
  'Quentin', 'Romain', 'Sebastien', 'Theo', 'Thibault', 'Vincent', 'Xavier', 'Yanis', 'Timothee', 'Mathieu',
  'Alexandre', 'Francois', 'Christophe', 'Benoit', 'Adrien', 'Achille', 'Alain', 'Alban', 'Albert', 'Amaury',
  'Ambroise', 'Anatole', 'Andre', 'Anthony', 'Armand', 'Arnaud', 'Auguste', 'Augustin', 'Aurelien', 'Aymeric',
  'Basile', 'Bastien', 'Bernard', 'Bertrand', 'Bruno', 'Camille', 'Cedric', 'Celestin', 'Cesar', 'Charles',
  'Christian', 'Claude', 'Colin', 'Come', 'Constant', 'Corentin', 'Cyprien', 'Cyril', 'David', 'Denis',
  'Didier', 'Dimitri', 'Dorian', 'Dylan', 'Edgard', 'Edmond', 'Edouard', 'Eliott', 'Elie', 'Eloan',
  'Emile', 'Emilien', 'Emmanuel', 'Eric', 'Ernest', 'Erwan', 'Esteban', 'Eugene', 'Evan', 'Fabien',
  'Fabrice', 'Felix', 'Ferdinand', 'Flavien', 'Florent', 'Franck', 'Frederic', 'Gael', 'Gaspard', 'Gaston',
  'Gauthier', 'Geoffrey', 'Georges', 'Gerald', 'Gerard', 'Germain', 'Ghislain', 'Gilles', 'Gregoire', 'Gregory',
  'Gustave', 'Guy', 'Hadrien', 'Henri', 'Herve', 'Hippolyte', 'Hubert', 'Hugues', 'Ilan', 'Isaac',
  'Ismael', 'Jacques', 'Jean', 'Jean-Baptiste', 'Jean-Claude', 'Jean-Luc', 'Jean-Marc', 'Jean-Michel', 'Jean-Pierre', 'Jeremie',
  'Jerome', 'Joachim', 'Jocelyn', 'Joel', 'Jonathan', 'Jordan', 'Joseph', 'Joris', 'Julian', 'Justin',
  'Karim', 'Kevin', 'Kylian', 'Landry', 'Leandre'
];
const FRANCE_FEMALE_FIRST_NAMES = [
  'Emma', 'Jade', 'Louise', 'Alice', 'Chloe', 'Lina', 'Lea', 'Rose', 'Anna', 'Mila',
  'Ines', 'Mia', 'Manon', 'Julia', 'Lou', 'Zoe', 'Camille', 'Agathe', 'Lena', 'Sarah',
  'Eva', 'Louna', 'Clara', 'Adele', 'Charlotte', 'Margaux', 'Lola', 'Lucie', 'Ambre', 'Anais',
  'Capucine', 'Clemence', 'Juliette', 'Mathilde', 'Oceane', 'Romane', 'Solene', 'Victoria', 'Pauline', 'Marion',
  'Marine', 'Laurine', 'Elise', 'Coline', 'Apolline', 'Celeste', 'Margot', 'Ninon', 'Jeanne', 'Suzanne',
  'Heloise', 'Eleonore', 'Clarisse', 'Aurore', 'Salome', 'Abby', 'Adelaide', 'Adeline', 'Adrienne', 'Agnes',
  'Aimee', 'Alba', 'Albane', 'Alexandra', 'Alexia', 'Alicia', 'Alienor', 'Aline', 'Alix', 'Alma',
  'Alya', 'Amandine', 'Amel', 'Amelie', 'Andrea', 'Angelique', 'Angele', 'Anissa', 'Anne', 'Anne-Sophie',
  'Anouk', 'Ariane', 'Armelle', 'Astrid', 'Aude', 'Audrey', 'Augustine', 'Aurelie', 'Axelle', 'Barbara',
  'Beatrice', 'Berenice', 'Bernadette', 'Bertille', 'Blandine', 'Brigitte', 'Calie', 'Candice', 'Carla', 'Carole',
  'Caroline', 'Cassandra', 'Cassandre', 'Catherine', 'Cecile', 'Celia', 'Celine', 'Cerise', 'Chantal', 'Charline',
  'Chiara', 'Christelle', 'Christiane', 'Christine', 'Claire', 'Claudine', 'Clea', 'Clementine', 'Clotilde', 'Colette',
  'Constance', 'Coralie', 'Corinne', 'Cyrielle', 'Delphine', 'Denise', 'Diane', 'Domitille', 'Doriane', 'Dorothee',
  'Edith', 'Eglantine', 'Elena', 'Eliane', 'Elina', 'Elisa', 'Elisabeth', 'Elodie', 'Eloise', 'Elsa',
  'Emilie', 'Emmanuelle', 'Enora', 'Estelle', 'Esther', 'Eugenie', 'Eulalie', 'Evelyne', 'Fabienne', 'Fanny',
  'Faustine', 'Felicie', 'Flavie', 'Fleur', 'Flora', 'Flore', 'Florence', 'Floriane', 'Francine', 'Francoise',
  'Gaelle', 'Garance', 'Genevieve', 'Geraldine', 'Gisele'
];
const FRANCE_LAST_NAMES = [
  'Martin', 'Bernard', 'Thomas', 'Petit', 'Robert', 'Richard', 'Durand', 'Dubois', 'Moreau', 'Laurent',
  'Simon', 'Michel', 'Lefebvre', 'Leroy', 'Roux', 'David', 'Bertrand', 'Morel', 'Fournier', 'Girard',
  'Bonnet', 'Dupont', 'Lambert', 'Fontaine', 'Rousseau', 'Vincent', 'Muller', 'Lefevre', 'Faure', 'Andre',
  'Mercier', 'Blanc', 'Guerin', 'Boyer', 'Garnier', 'Chevalier', 'Francois', 'Legrand', 'Gauthier', 'Garcia',
  'Perron', 'Clement', 'Morin', 'Nicolas', 'Henry', 'Roussel', 'Mathieu', 'Gautier', 'Masson', 'Marchand',
  'Duchemin', 'Pires', 'Lemaire', 'Dufour', 'Meunier', 'Robin', 'Denis', 'Dumont', 'Lucas', 'Joly',
  'Brun', 'Brunet', 'Gaillard', 'Barbier', 'Arnaud', 'Martinez', 'Gerard', 'Roche', 'Renard', 'Schmitt',
  'Roy', 'Leroux', 'Colin', 'Vidal', 'Caron', 'Picard', 'Roger', 'Fabre', 'Aubert', 'Lemoine',
  'Renaud', 'Dumas', 'Lacroix', 'Olivier', 'Philippe', 'Bourgeois', 'Pierre', 'Benoit', 'Rey', 'Leclerc',
  'Payet', 'Rolland', 'Leclercq', 'Guillaume', 'Lecomte', 'Lopez', 'Jean', 'Dupuy', 'Guillot', 'Hubert',
  'Berger', 'Carpentier', 'Sanchez', 'Dupuis', 'Moulin', 'Louis', 'Deschamps', 'Huet', 'Vasseur', 'Perez',
  'Boucher', 'Fleury', 'Royer', 'Klein', 'Jacquet', 'Adam', 'Paris', 'Poirier', 'Marty', 'Aubry',
  'Guyot', 'Carre', 'Charles', 'Renault', 'Charpentier', 'Menard', 'Maillard', 'Baron', 'Bertin', 'Bailly',
  'Herve', 'Schneider', 'Fernandez', 'Le Gall', 'Collet', 'Leger', 'Bouvier', 'Julien', 'Prevost', 'Millet',
  'Perrot', 'Daniel', 'Le Roux', 'Cousin', 'Germain', 'Breton', 'Besson', 'Langlois', 'Remy', 'Le Goff',
  'Pelletier', 'Leveque', 'Perrier', 'Lebrun', 'Barre', 'Leblanc', 'Gillet', 'Hamon', 'Monnier', 'Gomes',
  'Maréchal', 'Tessier', 'Lamy', 'Delaunay', 'Chauvin'
];

const ITALY_MALE_FIRST_NAMES = [
  'Leonardo', 'Francesco', 'Alessandro', 'Lorenzo', 'Mattia', 'Andrea', 'Gabriele', 'Riccardo', 'Tommaso', 'Edoardo',
  'Giuseppe', 'Antonio', 'Giovanni', 'Luigi', 'Vincenzo', 'Pietro', 'Salvatore', 'Carlo', 'Filippo', 'Federico',
  'Matteo', 'Marco', 'Davide', 'Christian', 'Samuele', 'Nicola', 'Daniele', 'Jacopo', 'Manuel', 'Simone',
  'Alessio', 'Michele', 'Alberto', 'Diego', 'Gabriel', 'Stefano', 'Giacomo', 'Giorgio', 'Luca', 'Mario',
  'Roberto', 'Claudio', 'Domenico', 'Angelo', 'Enrico', 'Fabio', 'Gianluca', 'Paolo', 'Rosario', 'Valerio',
  'Tiziano', 'Massimo', 'Emiliano', 'Luciano', 'Renato', 'Achille', 'Adolfo', 'Adriano', 'Agostino', 'Aldo',
  'Alfonso', 'Alfredo', 'Amedeo', 'Amerigo', 'Amos', 'Anastasio', 'Anselmo', 'Antonino', 'Arcangelo', 'Arduino',
  'Armando', 'Arnaldo', 'Arturo', 'Attilio', 'Augusto', 'Aurelio', 'Baldassarre', 'Bartolomeo', 'Basilio', 'Battista',
  'Benedetto', 'Beniamino', 'Benito', 'Bernardo', 'Biagio', 'Bruno', 'Calogero', 'Camillo', 'Carmelo', 'Carmine',
  'Cesare', 'Ciro', 'Clemente', 'Corrado', 'Cosimo', 'Costantino', 'Cristiano', 'Cristoforo', 'Damiano', 'Danilo',
  'Dante', 'Dario', 'Demetrio', 'Denis', 'Dino', 'Dionisio', 'Donato', 'Duccio', 'Edgardo', 'Edmondo',
  'Efisio', 'Egidio', 'Elia', 'Elio', 'Emanuele', 'Emilio', 'Enea', 'Enzo', 'Ercole', 'Ermanno',
  'Ernesto', 'Ettore', 'Eugenio', 'Ezio', 'Fabiano', 'Fabrizio', 'Fausto', 'Fedele', 'Felice', 'Ferdinando',
  'Fernando', 'Fiorenzo', 'Flavio', 'Fortunato', 'Franco', 'Fulvio', 'Furio', 'Gaetano', 'Gaspare', 'Gastone',
  'Gavino', 'Gennaro', 'Gerardo', 'Germano', 'Giacinto', 'Giancarlo', 'Gianfranco', 'Gianmarco', 'Gianmaria', 'Gianni',
  'Gianpaolo', 'Gianpiero', 'Gilberto', 'Gioacchino', 'Gioele', 'Giordano', 'Giosue', 'Giulio', 'Graziano', 'Gregorio',
  'Guglielmo', 'Guido', 'Iacopo', 'Ignazio', 'Ilario'
];
const ITALY_FEMALE_FIRST_NAMES = [
  'Sofia', 'Giulia', 'Aurora', 'Alice', 'Ginevra', 'Emma', 'Giorgia', 'Greta', 'Beatrice', 'Anna',
  'Maria', 'Francesca', 'Elena', 'Lucia', 'Giovanna', 'Rosa', 'Caterina', 'Angela', 'Teresa', 'Paola',
  'Chiara', 'Sara', 'Ludovica', 'Vittoria', 'Camilla', 'Martina', 'Nicole', 'Noemi', 'Matilde', 'Elisa',
  'Alessia', 'Benedetta', 'Carlotta', 'Eleonora', 'Federica', 'Gaia', 'Irene', 'Margherita', 'Marta', 'Rebecca',
  'Serena', 'Silvia', 'Valentina', 'Veronica', 'Arianna', 'Bianca', 'Claudia', 'Flavia', 'Laura', 'Miriam',
  'Simona', 'Alessandra', 'Cristina', 'Ilaria', 'Sabrina', 'Ada', 'Adelaide', 'Adele', 'Adriana', 'Agata',
  'Agnese', 'Alba', 'Alberta', 'Albina', 'Allegra', 'Alma', 'Amalia', 'Amanda', 'Ambra', 'Amelia',
  'Anastasia', 'Andreina', 'Angelica', 'Anita', 'Annalisa', 'Annamaria', 'Antonella', 'Antonia', 'Antonietta', 'Asia',
  'Assunta', 'Astrid', 'Augusta', 'Aurelia', 'Azzurra', 'Barbara', 'Berenice', 'Betta', 'Bruna', 'Carola',
  'Carolina', 'Cassandra', 'Catia', 'Cecilia', 'Celeste', 'Cinzia', 'Clara', 'Clarissa', 'Clelia', 'Clementina',
  'Cloe', 'Clotilde', 'Concetta', 'Consuelo', 'Cora', 'Corinna', 'Cornelia', 'Cosima', 'Costanza', 'Cristiana',
  'Dafne', 'Dalila', 'Daniela', 'Daria', 'Debora', 'Delia', 'Denise', 'Desiree', 'Diana', 'Diletta',
  'Dina', 'Dolores', 'Domenica', 'Donata', 'Donatella', 'Dora', 'Doriana', 'Dorotea', 'Eda', 'Edda',
  'Elena-Sofia', 'Eliana', 'Elide', 'Elisa-Maria', 'Elisabetta', 'Elvira', 'Emanuela', 'Emilia', 'Enrica', 'Erminia',
  'Ersilia', 'Ester', 'Eugenia', 'Eva', 'Evelina', 'Fabiana', 'Fabiola', 'Fatima', 'Fausta', 'Felicia',
  'Fernanda', 'Fiamma', 'Fiammetta', 'Filomena', 'Fiorella', 'Fiorenza', 'Flora', 'Franca', 'Fulvia', 'Gabriella',
  'Gemma', 'Germana', 'Giacinta', 'Giada', 'Gilda'
];
const ITALY_LAST_NAMES = [
  'Rossi', 'Russo', 'Ferrari', 'Esposito', 'Bianchi', 'Romano', 'Colombo', 'Ricci', 'Marino', 'Greco',
  'Bruno', 'Gallo', 'Conti', 'De Luca', 'Mancini', 'Costa', 'Giordano', 'Rizzo', 'Lombardi', 'Moretti',
  'Barbieri', 'Fontana', 'Santoro', 'Mariani', 'Rinaldi', 'Caruso', 'Ferrara', 'Galli', 'Martini', 'Leone',
  'Longo', 'Gentile', 'Martinelli', 'Vitale', 'Lombardo', 'Serra', 'Coppola', 'De Santis', 'D Angelo', 'Marini',
  'Palmieri', 'Monti', 'Farina', 'Benedetti', 'Silvestri', 'Bernardi', 'De Rosa', 'Fiore', 'Villa', 'Pellegrini',
  'Ruggiero', 'Sanna', 'Palumbo', 'D Amico', 'Piras', 'Fabbri', 'Bianco', 'Marchetti', 'Grasso', 'Messina',
  'Testa', 'Gatti', 'Pellegrino', 'Sala', 'Negri', 'Parisi', 'De Angelis', 'Rizzi', 'Orlando', 'Caputo',
  'Bellini', 'Castelli', 'Rossetti', 'Battaglia', 'Morelli', 'Giorgi', 'Amato', 'Sorrentino', 'Neri', 'Basile',
  'Riva', 'Donati', 'Pugliese', 'Pagano', 'Catalano', 'Politano', 'Costantini', 'Calabrese', 'Piazza', 'Milani',
  'Sartori', 'Grimaldi', 'Ferraro', 'Napolitano', 'Cattaneo', 'Ferretti', 'Valente', 'Mazza', 'Schiavone', 'Romagnoli',
  'Lorusso', 'Damiani', 'Barone', 'Pastore', 'Merlo', 'Sorrentino-Sud', 'Giuliani', 'Di Stefano', 'Puglisi', 'Pinto',
  'Guerra', 'Lucchesi', 'Pace', 'Giacomini', 'Pozzi', 'Basso', 'Sartor', 'Vaccari', 'Raimondi', 'Trevisan',
  'Zanetti', 'Moro', 'Zanotti', 'Pavan', 'Mazzaferro', 'Grassi', 'Volpe', 'Arena', 'Biagi', 'Cavaliere',
  'Corsi', 'Di Pietro', 'Ferraioli', 'Garofalo', 'Landi', 'Macri', 'Malerba', 'Medici', 'Monari', 'Mura',
  'Musso', 'Nocera', 'Oliva', 'Pacini', 'Panzeri', 'Paris', 'Patrizi', 'Pepe', 'Perri', 'Pettinato',
  'Piccolo', 'Pinna', 'Pirozzi', 'Pisani', 'Poli', 'Ponzio', 'Porta', 'Prati', 'Proietti', 'Quaglia',
  'Quaranta', 'Ragusa', 'Ranieri', 'Reale', 'Renzi'
];

const INDIA_MALE_FIRST_NAMES = [
  'Aarav', 'Vihaan', 'Vivaan', 'Ananya', 'Arjun', 'Sai', 'Ishan', 'Krishna', 'Aryan', 'Shaurya',
  'Atharv', 'Advik', 'Pranav', 'Ayush', 'Kabir', 'Rehaan', 'Reyansh', 'Mohammed', 'Rudra', 'Aaryan',
  'Devansh', 'Kushagra', 'Ishaan', 'Arnav', 'Aayush', 'Abhimanyu', 'Aditya', 'Advait', 'Agastya', 'Akshaj',
  'Anay', 'Aniruddh', 'Arhaan', 'Ayaan', 'Darsh', 'Daksh', 'Dhruv', 'Hridaan', 'Idhant', 'Ivaan',
  'Jivaj', 'Kanav', 'Laksh', 'Madhav', 'Naksh', 'Ojas', 'Parth', 'Pranay', 'Rishaan', 'Rohan',
  'Samar', 'Shlok', 'Tanmay', 'Utkarsh', 'Vedant', 'Viraj', 'Yash', 'Yug', 'Zayan', 'Ahad',
  'Chirag', 'Deepak', 'Gaurav', 'Karan', 'Manish', 'Aarush', 'Abhinav', 'Abhishek', 'Adarsh', 'Ajay',
  'Akash', 'Akhil', 'Akshay', 'Aman', 'Amar', 'Amit', 'Amol', 'Anand', 'Aniket', 'Anil',
  'Ankit', 'Ankur', 'Anmol', 'Ansh', 'Anshul', 'Anuj', 'Anupam', 'Apoorv', 'Aravind', 'Arihant',
  'Armaan', 'Arpit', 'Ashish', 'Ashok', 'Ashwin', 'Atul', 'Avinash', 'Azad', 'Balaji', 'Bharat',
  'Bhavesh', 'Bhuvan', 'Bipin', 'Chaitanya', 'Chandan', 'Chandrakant', 'Chetan', 'Chinmay', 'Darshan', 'Debashish',
  'Dev', 'Devesh', 'Dhananjay', 'Dharmendra', 'Dheeraj', 'Dilip', 'Dinesh', 'Dipesh', 'Divyansh', 'Farhan',
  'Gagan', 'Ganesh', 'Gautam', 'Girish', 'Gopal', 'Govind', 'Hardik', 'Hari', 'Harish', 'Harsh',
  'Harshad', 'Harshit', 'Hemant', 'Hitesh', 'Hrithik', 'Imran', 'Indrajeet', 'Jagdish', 'Jai', 'Jaideep',
  'Jatin', 'Jay', 'Jayant', 'Jayesh', 'Jeet', 'Jignesh', 'Jitendra', 'Kailash', 'Kamal', 'Kamlesh',
  'Kapil', 'Karthik', 'Kartik', 'Kaushik', 'Keshav', 'Ketan', 'Kiran', 'Kishore', 'Kunal', 'Kundan',
  'Lalit', 'Lokesh', 'Mahendra', 'Mahesh', 'Manav', 'Mandeep', 'Manoj', 'Mayank', 'Mayur', 'Mihir',
  'Milind', 'Mohan', 'Mohit', 'Mukesh', 'Mukul', 'Nakul', 'Naman', 'Nandkishore', 'Narendra', 'Naresh',
  'Naveen', 'Navin', 'Neeraj', 'Nihal', 'Nikhil', 'Nilesh', 'Niranjan', 'Niraj', 'Nirmal', 'Nishant',
  'Nitin', 'Om', 'Omkar', 'Pankaj', 'Paras'
];
const INDIA_FEMALE_FIRST_NAMES = [
  'Aadya', 'Ananya', 'Shanaya', 'Myra', 'Saanvi', 'Pari', 'Anaya', 'Aadhya', 'Diya', 'Anvi',
  'Isha', 'Avni', 'Navya', 'Sara', 'Siya', 'Kavya', 'Aavya', 'Aayushi', 'Aditi', 'Ahana',
  'Akshara', 'Amaya', 'Amrita', 'Anika', 'Anisha', 'Anushka', 'Aradhya', 'Bhavya', 'Chhavi', 'Drishti',
  'Esha', 'Gia', 'Hia', 'Inaya', 'Ishani', 'Jiya', 'Kaira', 'Kiara', 'Kyra', 'Lipi',
  'Mahi', 'Meher', 'Mishka', 'Naisha', 'Nitya', 'Ovi', 'Prisha', 'Riya', 'Sana', 'Tanya',
  'Tara', 'Trisha', 'Vanya', 'Vedika', 'Yashvi', 'Zoya', 'Riddhi', 'Siddhi', 'Pooja', 'Neha',
  'Priya', 'Aarti', 'Aashima', 'Abha', 'Aishwarya', 'Akanksha', 'Alia', 'Alka', 'Amisha', 'Anamika',
  'Anjali', 'Ankita', 'Anita', 'Anuja', 'Anupama', 'Anuradha', 'Aparna', 'Archana', 'Arpita', 'Arti',
  'Asha', 'Ashwini', 'Asmita', 'Avantika', 'Ayesha', 'Barkha', 'Bhavana', 'Bhumi', 'Bhumika', 'Bindu',
  'Bipasha', 'Chaitali', 'Chanda', 'Chandni', 'Charu', 'Chetna', 'Chitra', 'Damini', 'Deepa', 'Deepali',
  'Deepika', 'Deepti', 'Devika', 'Dhanashree', 'Dhara', 'Diksha', 'Dimple', 'Divya', 'Durga', 'Ekta',
  'Falguni', 'Farah', 'Gargi', 'Garima', 'Gauri', 'Gayatri', 'Geeta', 'Geetanjali', 'Gitanjali', 'Grishma',
  'Gulshan', 'Gunjan', 'Hema', 'Hemangi', 'Heena', 'Himani', 'Hina', 'Indira', 'Indu', 'Ira',
  'Ishita', 'Jagruti', 'Jahnvi', 'Janhvi', 'Jasleen', 'Jasmine', 'Jaya', 'Jayshree', 'Juhi', 'Jyoti',
  'Kajal', 'Kajol', 'Kalpana', 'Kalyani', 'Kamini', 'Kanchan', 'Kanika', 'Karishma', 'Komal', 'Kriti',
  'Kritika', 'Krupa', 'Khushi', 'Kusum', 'Lata', 'Lavanya', 'Leela', 'Madhavi', 'Madhu', 'Madhuri',
  'Mahima', 'Maitreyi', 'Mala', 'Malini', 'Mamta', 'Manasi', 'Mandira', 'Manisha', 'Manjari', 'Manju',
  'Mansi', 'Maya', 'Medha', 'Meena', 'Meenakshi', 'Meera', 'Megha', 'Meghna', 'Mitali', 'Mona',
  'Monika', 'Moumita', 'Mrinalini'
];
const INDIA_LAST_NAMES = [
  'Sharma', 'Verma', 'Gupta', 'Malhotra', 'Khanna', 'Iyer', 'Nair', 'Reddy', 'Singh', 'Khan',
  'Patel', 'Joshi', 'Kulkarni', 'Deshmukh', 'Chauhan', 'Mishra', 'Pandey', 'Yadav', 'Bose', 'Chatterjee',
  'Mukherjee', 'Dutta', 'Das', 'Sen', 'Banerjee', 'Ghosh', 'Sarkar', 'Roy', 'Pillai', 'Menon',
  'Rao', 'Naidu', 'Hegde', 'Shetty', 'Bhat', 'Prabhu', 'Agarwal', 'Bansal', 'Goel', 'Mittal',
  'Shah', 'Mehta', 'Trivedi', 'Pathak', 'Dubey', 'Tiwari', 'Shukla', 'Kapoor', 'Chopra', 'Anand',
  'Saxena', 'Srivastava', 'Rastogi', 'Bhatia', 'Gill', 'Ahuja', 'Somani', 'Jain', 'Tandon', 'Bajaj',
  'Thakur', 'Acharya', 'Adhikari', 'Agnihotri', 'Apte', 'Arora', 'Arya', 'Awasthi', 'Babbar', 'Badal',
  'Bagchi', 'Bahl', 'Baidya', 'Bajpai', 'Bakshi', 'Balakrishnan', 'Bandyopadhyay', 'Barman', 'Baruha', 'Basu',
  'Batra', 'Bedi', 'Behera', 'Bhagat', 'Bhalla', 'Bhandari', 'Bhardwaj', 'Bhargava', 'Bhasin', 'Bhatnagar',
  'Bhattacharya', 'Bhave', 'Bhonsle', 'Bhuinya', 'Bisht', 'Biswas', 'Bora', 'Borah', 'Chacko', 'Chadha',
  'Chakraborty', 'Chand', 'Chandra', 'Chandrasekhar', 'Chaudhary', 'Chavan', 'Chawla', 'Chettri', 'Choudhary', 'Choudhury',
  'Dalal', 'Dandekar', 'Dar', 'Dasgupta', 'Dave', 'Deo', 'Deol', 'Desai', 'Deshpande', 'Dev',
  'Dey', 'Dhaliwal', 'Dhar', 'Dhawan', 'Dhillon', 'Dixit', 'Dogra', 'Dua', 'Duggal', 'Dwivedi',
  'Gadgil', 'Gaikwad', 'Gandhi', 'Ganguly', 'Garg', 'Gaur', 'Gautam', 'George-K', 'Gera', 'Ghatak',
  'Ghoshal', 'Giri', 'Gokhale', 'Goswami', 'Gowda', 'Grewal', 'Grover', 'Guha', 'Gujral', 'Gulati',
  'Haldar', 'Handa', 'Haridas', 'Hazarika', 'Hooda', 'Inamdar', 'Jadhav', 'Jaiswal', 'Jha', 'Johar',
  'Joshi-K', 'Juneja', 'Kadam', 'Kakkar', 'Kale', 'Kalita', 'Kamat', 'Kamble', 'Kamath', 'Kanwar',
  'Kar', 'Karanth', 'Kashyap', 'Kaul', 'Kaur', 'Kaushik', 'Kazi', 'Kelkar', 'Khandelwal', 'Khatri',
  'Kher', 'Khosla', 'Khurana'
];

const IRELAND_MALE_FIRST_NAMES = [
  'Liam', 'Sean', 'Conor', 'Patrick', 'Cillian', 'Oisin', 'Fionn', 'Daniel', 'Jack', 'James',
  'Cian', 'Eoin', 'Rory', 'Darragh', 'Callum', 'Finn', 'Ryan', 'Harry', 'Adam', 'Alex',
  'Luke', 'Jamie', 'Thomas', 'Michael', 'Ronan', 'Aaron', 'Cormac', 'Donnacha', 'Shane', 'Mark',
  'Cathal', 'Padraig', 'Tadgh', 'Brian', 'Shay', 'Dylan', 'Kevin', 'Lorcan', 'Odhran', 'Senan',
  'Fiachra', 'Niall', 'David', 'Matthew', 'Christopher', 'Joseph', 'Robert', 'John', 'Paul', 'Stephen',
  'Colm', 'Diarmuid', 'Enda', 'Eoghan', 'Fergal', 'Aidan', 'Alan', 'Andrew', 'Anthony', 'Arthur',
  'Barry', 'Ben', 'Brendan', 'Breandan', 'Caolan', 'Caoimhin', 'Cathair', 'Charlie', 'Christy', 'Ciaran',
  'Colman', 'Conall', 'Conn', 'Corey', 'Craig', 'Daithi', 'Damien', 'Dara', 'Darren', 'Declan',
  'Denis', 'Derek', 'Dermot', 'Desmond', 'Donal', 'Donnchadh', 'Eamon', 'Eamonn', 'Edward', 'Elias',
  'Emmet', 'Ennis', 'Ethan', 'Evan', 'Fachtna', 'Feilim', 'Fergus', 'Finbar', 'Fintan', 'Flann',
  'Francis', 'Frank', 'Gabriel', 'Gareth', 'Garrett', 'Gary', 'Gavin', 'Gearoid', 'George', 'Gerard',
  'Glenn', 'Gordon', 'Graham', 'Greg', 'Hugh', 'Ian', 'Isaac', 'Jacob', 'Jarlath', 'Jason',
  'Jeff', 'Jeremiah', 'Joe', 'Jonathan', 'Jordan', 'Joshua', 'Justin', 'Karl', 'Keith', 'Kenneth',
  'Kieran', 'Killian', 'Kyle', 'Laurence', 'Leo', 'Leon', 'Lewis', 'Lochlann', 'Louis', 'Lucas',
  'Malachy', 'Manus', 'Marcus', 'Martin', 'Mason', 'Maurice', 'Max', 'Micheal', 'Milo', 'Morgan',
  'Nathan', 'Neil', 'Nicky', 'Noel', 'Noah', 'Ollie', 'Oran', 'Oscar', 'Owen', 'Paddy',
  'Paidi', 'Pauric', 'Pearse', 'Peadar', 'Peter'
];
const IRELAND_FEMALE_FIRST_NAMES = [
  'Aoife', 'Saoirse', 'Ciara', 'Niamh', 'Roisin', 'Siobhan', 'Cara', 'Fiadh', 'Maeve', 'Orla',
  'Sophie', 'Emily', 'Hannah', 'Mia', 'Grace', 'Lucy', 'Ella', 'Chloe', 'Anna', 'Sarah',
  'Katie', 'Emma', 'Holly', 'Kate', 'Sadhbh', 'Eimear', 'Clodagh', 'Caoimhe', 'Aisling', 'Sinead',
  'Laura', 'Rachel', 'Amy', 'Freya', 'Molly', 'Lauren', 'Robyn', 'Faye', 'Isabelle', 'Zoe',
  'Abbie', 'Leah', 'Megan', 'Amber', 'Rebecca', 'Shauna', 'Grainne', 'Emer', 'Dearbhla', 'Bronagh',
  'Deirdre', 'Orlaith', 'Riona', 'Tara', 'Ailbhe', 'Aine', 'Alannah', 'Alex', 'Alexandra', 'Alice',
  'Alison', 'Alva', 'Amanda', 'Amelia', 'Andrea', 'Angela', 'Ann', 'Anne', 'Annette', 'Aoibhe',
  'Aoibheann', 'Aoibhin', 'Ava', 'Bairbre', 'Bebhinn', 'Bernadette', 'Blathnaid', 'Breda', 'Brenda', 'Bridget',
  'Brid', 'Bridin', 'Brona', 'Cait', 'Caitlin', 'Caitriona', 'Caragh', 'Carmel', 'Caroline', 'Catherine',
  'Cathy', 'Celine', 'Charlotte', 'Christina', 'Christine', 'Claire', 'Clara', 'Clare', 'Cliona', 'Colette',
  'Colleen', 'Cora', 'Croia', 'Danielle', 'Dara-Jane', 'Deborah', 'Delia', 'Denise', 'Diane', 'Doireann',
  'Dolores', 'Donna', 'Doreen', 'Dorothy', 'Eabha', 'Eadaoin', 'Edel', 'Eibhlin', 'Eileen', 'Eilis',
  'Elaine', 'Eleanor', 'Elena', 'Elizabeth', 'Ellen', 'Ellie', 'Erin', 'Esther', 'Ethna', 'Eva',
  'Eve', 'Evelyn', 'Evie', 'Fidelma', 'Finola', 'Fiona', 'Fionnuala', 'Florence', 'Frances', 'Gemma',
  'Genevieve', 'Georgina', 'Geraldine', 'Gillian', 'Glenda', 'Gracie', 'Greta', 'Haley', 'Harriet', 'Hazel',
  'Heather', 'Heidi', 'Helen', 'Helena', 'Hilary', 'Imelda', 'Imogen', 'Irene', 'Iris', 'Isla',
  'Isobel', 'Ita', 'Jacinta', 'Jacqueline', 'Jade', 'Jane'
];
const IRELAND_LAST_NAMES = [
  'Murphy', 'Kelly', 'Byrne', 'Ryan', 'O Brien', 'Walsh', 'O Sullivan', 'O Connor', 'Doyle', 'McCarthy',
  'Gallagher', 'O Neill', 'Lynch', 'Murray', 'Quinn', 'Moore', 'McLoughlin', 'O Carroll', 'Daly', 'Connolly',
  'Wilson', 'Dunne', 'Brennan', 'Burke', 'Collins', 'Campbell', 'Clarke', 'Johnston', 'Hughes', 'Farrell',
  'Fitzgerald', 'O Reilly', 'Hayes', 'Power', 'Moloney', 'Hogan', 'O Donnell', 'Regan', 'Kenny', 'Whelan',
  'Moran', 'Higgins', 'McGrath', 'Casey', 'Foley', 'O Mahony', 'Sullivan', 'Maher', 'Brady', 'Sweeney',
  'Keane', 'Flanagan', 'Cullen', 'Nolan', 'Brophy', 'Ahern', 'Barry', 'Barrett', 'Begley', 'Bell',
  'Boyle', 'Boylan', 'Bradley', 'Breen', 'Browne', 'Buckley', 'Butler', 'Cahill', 'Callaghan', 'Carey',
  'Carroll', 'Cassidy', 'Clancy', 'Cleary', 'Coffey', 'Coleman', 'Conlon', 'Conroy', 'Conway', 'Cooney',
  'Corcoran', 'Cosgrave', 'Costello', 'Cotter', 'Coughlan', 'Courtney', 'Cregan', 'Cronin', 'Crowley', 'Cummins',
  'Cunningham', 'Curran', 'Cusack', 'Dalton', 'Dempsey', 'Devlin', 'Dillon', 'Doherty', 'Dolan', 'Donnelly',
  'Donoghue', 'Donohoe', 'Donovan', 'Doran', 'Dowling', 'Duffy', 'Duggan', 'Egan', 'Enright', 'Fagan',
  'Fahey', 'Fallon', 'Feeney', 'Fennelly', 'Finnegan', 'Fitzpatrick', 'Fitzsimons', 'Flaherty', 'Fleming', 'Flood',
  'Flynn', 'Forde', 'Fox', 'Gaffney', 'Galvin', 'Garvey', 'Gavin', 'Geoghegan', 'Gibbons', 'Gleeson',
  'Glynn', 'Gorman', 'Grace', 'Graham', 'Grant', 'Griffin', 'Guinan', 'Hall', 'Halpin', 'Hamilton',
  'Hanlon', 'Hanna', 'Hannon', 'Harrington', 'Hartnett', 'Healy', 'Heffernan', 'Hegarty', 'Hennessy', 'Henry',
  'Hickey', 'Hoey', 'Holland', 'Hurley', 'Hyland', 'Jackson', 'Jennings', 'Jordan', 'Joyce', 'Kane',
  'Kavanagh', 'Kearney', 'Kearns', 'Keating', 'Keegan'
];

const AUSTRIA_MALE_FIRST_NAMES = [
  'Lukas', 'Florian', 'Maximilian', 'Tobias', 'Paul', 'David', 'Alexander', 'Felix', 'Jakob', 'Jonas',
  'Elias', 'Sebastian', 'Moritz', 'Leon', 'Philipp', 'Julian', 'Marcel', 'Simon', 'Fabian', 'Daniel',
  'Michael', 'Thomas', 'Matthias', 'Stefan', 'Christian', 'Christoph', 'Johannes', 'Manuel', 'Benjamin', 'Clemens',
  'Dominik', 'Gabriel', 'Jan', 'Kilian', 'Lorenz', 'Mario', 'Martin', 'Niklas', 'Oliver', 'Patrick',
  'Raphael', 'Samuel', 'Tim', 'Valentin', 'Vincent', 'Adrian', 'Andreas', 'Anton', 'Bernhard', 'Gerald',
  'Harald', 'Helmut', 'Josef', 'Karl', 'Markus', 'Aaron', 'Adam', 'Albin', 'Alex', 'Alfred',
  'Alois', 'Andre', 'Arnold', 'Arthur', 'August', 'Bastian', 'Ben', 'Benedikt', 'Bernd', 'Berthold',
  'Bruno', 'Carsten', 'Claus', 'Constantin', 'Christopher', 'Dario', 'Dennis', 'Dieter', 'Dietmar', 'Eduard',
  'Egon', 'Emanuel', 'Emil', 'Engelbert', 'Erich', 'Erik', 'Ernst', 'Erwin', 'Eugen', 'Ferdinand',
  'Finn', 'Franz', 'Friedrich', 'Georg', 'Gerhard', 'Gernot', 'Gottfried', 'Gregor', 'Gunter', 'Gunther',
  'Gustav', 'Hannes', 'Hans', 'Hartmut', 'Heinrich', 'Heinz', 'Henry', 'Herbert', 'Hermann', 'Herwig',
  'Horst', 'Hubert', 'Hugo', 'Ignaz', 'Jannik', 'Joachim', 'Johann', 'Jonathan', 'Jorg', 'Julius',
  'Jurgen', 'Kai', 'Kaspar', 'Kevin', 'Klaus', 'Konrad', 'Konstantin', 'Kurt', 'Laurenz', 'Leander',
  'Leo', 'Leonard', 'Leopold', 'Levi', 'Liam', 'Linus', 'Loris', 'Luca', 'Ludwig', 'Luis',
  'Manfred', 'Marc', 'Marco', 'Marius', 'Matteo', 'Max', 'Meinhard', 'Milo', 'Nico', 'Niko',
  'Nikolaus', 'Noah', 'Norbert', 'Oskar', 'Oswald', 'Otmar', 'Otto', 'Pascal', 'Peter', 'Quirin',
  'Rainer', 'Reinhard', 'Reinhold', 'Rene', 'Richard'
];
const AUSTRIA_FEMALE_FIRST_NAMES = [
  'Anna', 'Sophie', 'Lena', 'Emma', 'Marie', 'Mia', 'Laura', 'Hannah', 'Katharina', 'Julia',
  'Sarah', 'Lara', 'Elena', 'Johanna', 'Valentina', 'Theresa', 'Victoria', 'Lisa', 'Miriam', 'Nina',
  'Clara', 'Lea', 'Emilia', 'Amelie', 'Anja', 'Annalena', 'Barbara', 'Christina', 'Elisabeth', 'Eva',
  'Franziska', 'Jana', 'Jasmin', 'Jennifer', 'Kerstin', 'Leonie', 'Magdalena', 'Maria', 'Marlene', 'Melanie',
  'Nicole', 'Patricia', 'Romina', 'Sabrina', 'Stefanie', 'Verena', 'Sandra', 'Astrid', 'Birgit', 'Claudia',
  'Adelheid', 'Agnes', 'Alexandra', 'Alice', 'Alina', 'Alma', 'Amalia', 'Andrea', 'Angela', 'Angelika',
  'Anita', 'Anni', 'Annika', 'Antonia', 'Aurelia', 'Beate', 'Beatrix', 'Bettina', 'Bianca', 'Brigitte',
  'Carina', 'Carla', 'Carmen', 'Carolin', 'Caroline', 'Celina', 'Charlotte', 'Chiara', 'Christa', 'Christiane',
  'Christine', 'Cora', 'Cornelia', 'Dagmar', 'Daniela', 'Daria', 'Denise', 'Diana', 'Dora', 'Doris',
  'Dorothea', 'Edith', 'Eleonora', 'Elfi', 'Elfriede', 'Elisa', 'Ella', 'Ellen', 'Elsa', 'Elvira',
  'Erika', 'Erna', 'Esther', 'Evelyn', 'Fabienne', 'Felicitas', 'Fiona', 'Florentina', 'Frieda', 'Gabriele',
  'Gerda', 'Gerlinde', 'Gertrud', 'Gisela', 'Greta', 'Gudrun', 'Hanna', 'Hannelore', 'Hedwig', 'Heidi',
  'Heike', 'Helen', 'Helena', 'Helene', 'Helga', 'Herta', 'Hilde', 'Hildegard', 'Ida', 'Ilona',
  'Ilse', 'Ina', 'Ines', 'Inga', 'Inge', 'Ingeborg', 'Ingrid', 'Irene', 'Iris', 'Irma',
  'Irmgard', 'Isabel', 'Isabella', 'Isabelle', 'Jacqueline', 'Janina', 'Josefine', 'Judith', 'Juliane', 'Jutta'
];
const AUSTRIA_LAST_NAMES = [
  'Gruber', 'Brunner', 'Pichler', 'Steiner', 'Moser', 'Mayer', 'Hofer', 'Leitner', 'Berger', 'Fuchs',
  'Eder', 'Fischer', 'Schmid', 'Winkler', 'Weber', 'Schwarz', 'Maier', 'Schneider', 'Huber', 'Bauer',
  'Wagner', 'Wallner', 'Egger', 'Baumgartner', 'Binder', 'Aigner', 'Haas', 'Wurzer', 'Koller', 'Ebner',
  'Reiter', 'Mayr', 'Schuster', 'Wolf', 'Ortner', 'Zauner', 'Hackl', 'Weiss', 'Graf', 'Wimmer',
  'Kern', 'Stadler', 'Kaser', 'Kaufmann', 'Brandl', 'Unger', 'Rieder', 'Friedl', 'Strobl', 'Kohl',
  'Schmidl', 'Rauch', 'Lackner', 'Kogler', 'Mandl', 'Lechner', 'Haider', 'Lang', 'Strasser', 'Bauer-Wien',
  'Winter', 'Auer', 'Kofler', 'Fritz', 'Lenz', 'Holzer', 'Mair', 'Seidl', 'Hofmann', 'Schlager',
  'Pirker', 'Thaler', 'Resch', 'Grabner', 'Posch', 'Wieser', 'Ziegler', 'Knoll', 'Deutsch', 'Linder',
  'Hahn', 'Vogl', 'Schubert', 'Sommer', 'Kainz', 'Rieger', 'Karner', 'Scharf', 'Kramer', 'Frank',
  'Herzog', 'Hartl', 'Neumann', 'Jager', 'Pfeiffer', 'Fink', 'Krenn', 'Bock', 'Zechner', 'Lehner',
  'Lindner', 'Novak', 'Horvath', 'Kral', 'Weidinger', 'Frey', 'Glaser', 'Hafner', 'Hauer', 'Heigl',
  'Heller', 'Hofbauer', 'Holzinger', 'Hutter', 'Jandl', 'Jung', 'Kaiser', 'Kaltenbrunner', 'Kapeller', 'Kastner',
  'Kerschbaumer', 'Kirchner', 'Kitzmuller', 'Klaus', 'Klein', 'Klinger', 'Klotz', 'Koch', 'Konig', 'Kopf',
  'Korn', 'Kraus', 'Kreuzer', 'Kriegl', 'Kroll', 'Kuhn', 'Kunz', 'Kurz', 'Laimer', 'Lamprecht',
  'Langer', 'Lasser', 'Lauber', 'Leeb', 'Lederer', 'Lehmann', 'Leitgeb', 'Lenz-Graz', 'Lettner', 'Lichtenegger',
  'Lienhart', 'Loffler', 'Loibl', 'Lorenz', 'Luger', 'Lutz', 'Mader', 'Mahr', 'Maierhofer', 'Malle',
  'Marek', 'Markl', 'Marth', 'Maurer', 'Mayerhofer'
];

const MALAYSIA_MALE_FIRST_NAMES = [
  'Ahmad', 'Muhammad', 'Adam', 'Amir', 'Daniel', 'Harith', 'Chung', 'Wei', 'Bryan', 'Sivanesan',
  'Kavinesh', 'Zakir', 'Faizal', 'Imran', 'Danish', 'Jason', 'Kevin', 'Adrian', 'Aiman', 'Akmal',
  'Alif', 'Ammar', 'Anwar', 'Arif', 'Ashraf', 'Azlan', 'Azman', 'Azmi', 'Badrul', 'Farhan',
  'Farid', 'Firdaus', 'Hafiz', 'Hakim', 'Hamzah', 'Hazim', 'Haziq', 'Hidayat', 'Hilmi', 'Idris',
  'Ikhwan', 'Irfan', 'Iskandar', 'Ismail', 'Izzat', 'Kamal', 'Khairul', 'Luqman', 'Mahathir', 'Nabil',
  'Najib', 'Nasir', 'Nazri', 'Nizam', 'Rafiq', 'Rahim', 'Rashid', 'Razak', 'Rizal', 'Roslan',
  'Safwan', 'Salman', 'Shahrul', 'Syafiq', 'Syahir', 'Syed', 'Taufiq', 'Zainal', 'Zulkifli', 'Jun Jie',
  'Wai Keong', 'Kok Wai', 'Kah Seng', 'Chee Keong', 'Choon Hee', 'Zhi Hao', 'Jia Wei', 'Ming Xuan', 'Yu Ze', 'Zi Xuan',
  'Arvind', 'Dev', 'Dinesh', 'Ganesh', 'Harish', 'Karthik', 'Kiran', 'Mohan', 'Naveen', 'Prakash',
  'Pravin', 'Raj', 'Ramesh', 'Ruben', 'Sanjay', 'Sathish', 'Surya', 'Vikram', 'Vinod', 'Vishnu'
];
const MALAYSIA_FEMALE_FIRST_NAMES = [
  'Siti', 'Nur', 'Aisha', 'Irdina', 'Mei Ling', 'Hui Ling', 'Priya', 'Anis', 'Farah', 'Hannah',
  'Michelle', 'Kavitha', 'Zara', 'Amanda', 'Chloe', 'Yasmin', 'Divya', 'Adibah', 'Afifah', 'Aina',
  'Aini', 'Alia', 'Alyaa', 'Amalina', 'Amira', 'Aqilah', 'Asma', 'Atiqah', 'Azizah', 'Balqis',
  'Batrisyia', 'Dalila', 'Damia', 'Dayang', 'Diana', 'Dina', 'Erna', 'Fadhilah', 'Fatin', 'Fazura',
  'Halimah', 'Hana', 'Hanis', 'Hasnah', 'Hidayah', 'Humaira', 'Husna', 'Iman', 'Intan', 'Izzati',
  'Jannah', 'Khadijah', 'Laila', 'Liyana', 'Maira', 'Maisarah', 'Mariam', 'Marissa', 'Maryam', 'Mastura',
  'Mawar', 'Mira', 'Munirah', 'Nabila', 'Nadia', 'Nadiah', 'Najwa', 'Natasha', 'Nasuha', 'Nor',
  'Nora', 'Norfazilah', 'Nurul', 'Qistina', 'Putri', 'Nurin', 'Rania', 'Rohani', 'Rozita', 'Sabrina',
  'Safiyyah', 'Salmah', 'Sarah', 'Sharifah', 'Shaza', 'Suhana', 'Syafiqah', 'Syahirah', 'Syakirah', 'Syazwani',
  'Li Ying', 'Xin Yi', 'Jia Yi', 'Pei Shan', 'Siew Mei', 'Anjali', 'Deepa', 'Gayathri', 'Revathi', 'Shalini'
];
const MALAYSIA_LAST_NAMES = [
  'Tan', 'Wong', 'Lee', 'Lim', 'Ng', 'Chua', 'Rahman', 'Abdullah', 'Ismail', 'Ibrahim',
  'Razak', 'Subramaniam', 'Ramasamy', 'Kaur', 'Singh', 'Chen', 'Teoh', 'Goh', 'Ong', 'Chan',
  'Chin', 'Yap', 'Chong', 'Lau', 'Liew', 'Low', 'Ho', 'Loh', 'Sim', 'Yeoh',
  'Cheah', 'Khoo', 'Leong', 'Ooi', 'Tew', 'Chia', 'Kwan', 'Soh', 'Fong', 'Foo',
  'Koh', 'Pang', 'Sia', 'Tai', 'Teh', 'Teng', 'Tiong', 'Too', 'Wee', 'Yee',
  'Yeo', 'Yong', 'Yip', 'Hassan', 'Hussein', 'Ali', 'Omar', 'Othman', 'Ahmad', 'Bakar',
  'Halim', 'Hamid', 'Harun', 'Hashim', 'Idris', 'Jaafar', 'Jamaludin', 'Kadir', 'Kamal', 'Kamarudin',
  'Karim', 'Kassim', 'Latif', 'Mahmud', 'Majid', 'Malek', 'Mansor', 'Mat', 'Mohamed', 'Mohd',
  'Musa', 'Mustafa', 'Nordin', 'Osman', 'Ramli', 'Rashid', 'Rosli', 'Saad', 'Said', 'Salleh',
  'Samad', 'Shafie', 'Shah', 'Sulaiman', 'Tahir', 'Talib', 'Yaacob', 'Yahya', 'Yusof', 'Zainal',
  'Krishnan', 'Nair', 'Menon', 'Pillai', 'Govindan', 'Muniandy', 'Natarajan', 'Shanmugam', 'Velu', 'Arumugam'
];

const BANGLADESH_MALE_FIRST_NAMES = [
  'Shamsil', 'Arafin', 'Tanvir', 'Ahsan', 'Rahim', 'Karim', 'Sabbir', 'Nayeem', 'Fahim', 'Mahmud',
  'Abdullah', 'Abir', 'Adnan', 'Afif', 'Akash', 'Alamin', 'Alif', 'Aminul', 'Anik', 'Anisur',
  'Arif', 'Arman', 'Asad', 'Ashik', 'Ashiqur', 'Ashraful', 'Asif', 'Atik', 'Azizul', 'Babul',
  'Badhon', 'Bappy', 'Bashir', 'Bijoy', 'Biplob', 'Delwar', 'Didar', 'Emon', 'Enamul', 'Faisal',
  'Farhan', 'Faruk', 'Ferdous', 'Firoz', 'Fuad', 'Gias', 'Habib', 'Habibur', 'Hafiz', 'Hamid',
  'Hasan', 'Hasib', 'Hasibul', 'Helal', 'Hridoy', 'Humayun', 'Ibrahim', 'Imran', 'Iqbal', 'Irfan',
  'Ismail', 'Jahid', 'Jahangir', 'Jalal', 'Jamal', 'Jasim', 'Javed', 'Jewel', 'Jibon', 'Joy',
  'Jubayer', 'Kabir', 'Kamal', 'Kamrul', 'Kazi', 'Khaled', 'Khalil', 'Khorshed', 'Liton', 'Lokman',
  'Lutfor', 'Mahbub', 'Mahfuz', 'Mahmudul', 'Mahtab', 'Majed', 'Mamun', 'Manik', 'Maruf', 'Masud',
  'Masum', 'Mehedi', 'Mizanur', 'Mobarak', 'Mohsin', 'Moinul', 'Monir', 'Monirul', 'Morshed', 'Mostafa'
];
const BANGLADESH_FEMALE_FIRST_NAMES = [
  'Nusrat', 'Sadia', 'Fatima', 'Ayesha', 'Tasnim', 'Farhana', 'Samira', 'Sumaiya', 'Anika', 'Afia',
  'Afsana', 'Afroza', 'Airin', 'Akhi', 'Aklima', 'Amena', 'Amirah', 'Anjuman-Ara', 'Anjuman', 'Arifa',
  'Arpita', 'Asma', 'Atia', 'Bilkis', 'Bithi', 'Bristi', 'Bushra', 'Champa', 'Dilara', 'Dipa',
  'Doly', 'Eva', 'Fahmida', 'Faria', 'Farida', 'Farzana', 'Ferdousi', 'Firoza', 'Halima', 'Hasina',
  'Helena', 'Hena', 'Humaira', 'Ishrat', 'Israt', 'Jahanara', 'Jannat', 'Jannatul', 'Jasmine', 'Jesmin',
  'Jhumur', 'Jolly', 'Kabita', 'Kakoli', 'Kamrun', 'Kaniz', 'Khadija', 'Khaleda', 'Kohinoor', 'Konika',
  'Kousalya', 'Laboni', 'Laila', 'Lamia', 'Lipi', 'Liza', 'Lubna', 'Mahbuba', 'Mahfuza', 'Mahmuda',
  'Maimuna', 'Maliha', 'Marium', 'Marufa', 'Masuda', 'Mehjabin', 'Mim', 'Mina', 'Mita', 'Monira',
  'Morsheda', 'Mou', 'Mousumi', 'Muktadir', 'Mumtaz', 'Munni', 'Nabila', 'Nadia', 'Nadira', 'Nafisa',
  'Nahar', 'Nahid', 'Nahida', 'Naima', 'Najma', 'Nasima', 'Nasrin', 'Nazia', 'Nazma', 'Naznin'
];
const BANGLADESH_LAST_NAMES = [
  'Ullah', 'Hasan', 'Ahmed', 'Rahman', 'Chowdhury', 'Islam', 'Hossain', 'Khan', 'Ali', 'Siddique',
  'Abedin', 'Afroz', 'Ahsan', 'Akash-BD', 'Akhtar', 'Akter', 'Alam', 'Alom', 'Amin', 'Anam',
  'Anwar', 'Arif-BD', 'Asad-BD', 'Azad', 'Azam', 'Aziz', 'Babu', 'Badsha', 'Bakar', 'Baksh',
  'Banu', 'Barua', 'Bashar', 'Begum', 'Bhuiyan', 'Biswas', 'Bari', 'Chakma', 'Chakraborty', 'Chatterjee',
  'Das', 'Deb', 'Debnath', 'Dewan', 'Dey', 'Dhar', 'Dutta', 'Faruk-BD', 'Ferdous-BD', 'Gazi',
  'Ghosh', 'Gomes', 'Guha', 'Habib-BD', 'Haidar', 'Haider', 'Hakim', 'Halder', 'Halim', 'Hamid-BD',
  'Haque', 'Harun', 'Hashem', 'Hoque', 'Huda', 'Humayun-BD', 'Huq', 'Ibrahim-BD', 'Imam', 'Iqbal-BD',
  'Jahan', 'Jalil', 'Jaman', 'Kabir-BD', 'Kadir', 'Kamal-BD', 'Karim-BD', 'Karmakar', 'Kazi-BD', 'Khaled-BD',
  'Khalek', 'Khalil-BD', 'Khanam', 'Khandaker', 'Khatun', 'Khondokar', 'Kibria', 'Kundu', 'Laskar', 'Latif',
  'Mahbub-BD', 'Mahmud-BD', 'Majumdar', 'Malek', 'Mallick', 'Mamun-BD', 'Mandal', 'Mannan', 'Matin', 'Mazumder'
];

const TAIWAN_MALE_FIRST_NAMES = [
  'Chia-Hao', 'Chih-Ming', 'Chun-Hung', 'Kuan-Yu', 'Po-Han', 'Yu-Hsuan', 'Wei-Ting', 'Cheng-En', 'Pin-Jui', 'Yu-Chen',
  'Po-Yu', 'Tzu-Hao', 'Hao-Yu', 'Yen-Ting', 'Ming-Hao', 'Chia-Wei', 'Kuan-Ting', 'Yi-Chen', 'Po-Chun', 'Cheng-Han',
  'Chun-Chieh', 'Chih-Hao', 'Chih-Wei', 'Chun-Hsien', 'Chih-Chiang', 'Chun-Wei', 'Chih-Cheng', 'Chia-Hung', 'Chih-Hung', 'Chun-Lin',
  'Chia-Ming', 'Chih-Chieh', 'Chun-Yu', 'Chia-Chun', 'Chih-Chung', 'Chung-Han', 'Cheng-Yu', 'Cheng-Hao', 'Cheng-Yen', 'Cheng-Hsien',
  'Che-Wei', 'Ching-Yu', 'Ching-Wei', 'Ching-Hsuan', 'Ching-Lin', 'Hao-Jan', 'Hao-Wei', 'Hao-Ting', 'Hao-En', 'Hao-Chun',
  'Hsiang-Yu', 'Hung-Yi', 'Hung-Wei', 'Hung-Ming', 'Kai-Wen', 'Kai-Chieh', 'Kai-Yu', 'Kai-Hsiang', 'Kai-Ting', 'Po-Ting',
  'Po-Wei', 'Po-Yen', 'Po-Hsiang', 'Po-Jui', 'Ping-Han', 'Ping-Hsuan', 'Shao-Yu', 'Shih-Chieh', 'Sheng-Yu', 'Sheng-Wei',
  'Sheng-Chieh', 'Tsung-Han', 'Tsung-Hsien', 'Tsung-Yu', 'Tzu-Wei', 'Tzu-Chieh', 'Tzu-Hsien', 'Tzu-Chun', 'Wei-Chieh', 'Wei-Lun',
  'Wei-Chen', 'Wei-Che', 'Wei-Cheng', 'Wei-Hao', 'Wei-Han', 'Wen-Hao', 'Wen-Chieh', 'Wen-Yen', 'Yen-Yu', 'Yen-Chun',
  'Yi-Hsuan', 'Yi-Wei', 'Yi-Chieh', 'Yu-Ting', 'Yu-Wei', 'Yu-Lun', 'Yu-Chieh', 'Yu-Che', 'Yu-En', 'Yu-Hsiang'
];
const TAIWAN_FEMALE_FIRST_NAMES = [
  'Shu-Fen', 'Shu-Hui', 'Mei-Ling', 'Ya-Ting', 'Yi-Chun', 'Hsin-Yi', 'Yu-Ting', 'Chia-Ying', 'Pei-Shan', 'Tzu-Ching',
  'Pin-Hsuan', 'Yu-Hsuan', 'Chih-Yu', 'Yi-Ting', 'Wan-Ting', 'Chia-Yu', 'Hsin-Yu', 'Yun-Chen', 'Shu-Ching', 'Shu-Chuan',
  'Shu-Hua', 'Shu-chen', 'Mei-Hui', 'Mei-Yu', 'Mei-Chuan', 'Mei-Fang', 'Li-Hua', 'Li-Ling', 'Li-Fen', 'Ya-Wen',
  'Ya-Chun', 'Ya-Fang', 'Ya-Hui', 'Ya-Chu', 'Yi-Fang', 'Yi-Ching', 'Yi-Hsuan', 'Yi-Shan', 'Yi-Wen', 'Yi-Ling',
  'Yi-Chen', 'Yi-Ju', 'Hsin-Ying', 'Hsin-Ju', 'Hsin-Yen', 'Hsin-Hui', 'Hsin-Jui', 'Hsin-Chieh', 'Yu-Ching', 'Yu-Wen',
  'Yu-Shan', 'Yu-Chen', 'Yu-Chieh', 'Yu-Chun', 'Yu-Han', 'Yu-Ju', 'Chia-Ling', 'Chia-Hui', 'Chia-Wen', 'Chia-Hsuan',
  'Chia-Chun', 'Chia-Yi', 'Chia-Chi', 'Pei-Chi', 'Pei-Chun', 'Pei-Yu', 'Pei-Ying', 'Pei-Wen', 'Pei-Hsuan', 'Pei-Fen',
  'Tzu-Yu', 'Tzu-Yin', 'Tzu-Hsuan', 'Tzu-Ying', 'Tzu-Chi', 'Tzu-Han', 'Tzu-Yun', 'Ching-Yi', 'Ching-Wen', 'Ching-Yu',
  'Ching-Hsuan', 'Ching-Ya', 'Ching-Ting', 'Ching-Fang', 'Chih-Ching', 'Chih-Hsuan', 'Chih-Ying', 'Chih-Lin', 'Wan-Yu', 'Wan-Chun',
  'Wan-Ju', 'Wan-Ying', 'Wan-Lin', 'Wen-Ting', 'Wen-Hsin', 'Wen-Chi', 'Wen-Yu', 'Yun-Ting', 'Yun-Hsuan', 'Yun-Chieh'
];
const TAIWAN_LAST_NAMES = [
  'Chen', 'Lin', 'Huang', 'Chang', 'Lee', 'Wang', 'Wu', 'Liu', 'Tsai', 'Yang',
  'Hsu', 'Cheng', 'Hsieh', 'Kuo', 'Hung', 'Tseng', 'Liao', 'Chou', 'Yeh', 'Lu',
  'Chiu', 'Su', 'Chiang', 'Ho', 'Hsiao', 'Lo', 'Kao', 'Pan', 'Chuang', 'Chu',
  'Chung', 'Peng', 'Yu', 'Hu', 'Shih', 'Shen', 'Yao', 'Ko', 'Liang', 'Yen',
  'Weng', 'Wei', 'Teng', 'Tai', 'Fan', 'Sung', 'Fang', 'Tuan', 'Fu', 'Hou',
  'Ting', 'Tien', 'Ku', 'Ma', 'Chin', 'Tung', 'Tang', 'Chien', 'Lan', 'PAI',
  'Shao', 'Kang', 'Wen', 'Po', 'HUNG-TW', 'Chin-TW', 'Feng', 'Chi', 'Su-TW', 'Luo',
  'Tsao', 'Hsueh', 'Han', 'Lien', 'Ni', 'Tang-TW', 'Yen-TW', 'Chao', 'Chia', 'Chiao',
  'Chou-TW', 'Chu-TW', 'Chuan', 'Chueh', 'Hao', 'Hsi', 'Hsia', 'Hsiang', 'Hsin', 'Hsing',
  'Hsiung', 'Hua', 'Huan', 'Jao', 'Jen', 'Juan', 'Jung', 'Kan', 'Keng', 'Kuan'
];

const SPAIN_MALE_FIRST_NAMES = [
  'Alejandro', 'Hugo', 'Mateo', 'Martin', 'Lucas', 'Leo', 'Daniel', 'Manuel', 'Pablo', 'Alvaro',
  'Adrian', 'Enzo', 'Mario', 'Diego', 'David', 'Oliver', 'Marcos', 'Thiago', 'Marco', 'Alex',
  'Javier', 'Izan', 'Bruno', 'Miguel', 'Antonio', 'Gonzalo', 'Liam', 'Gael', 'Marc', 'Carlos',
  'Juan', 'Angel', 'Dylan', 'Nicolas', 'Jose', 'Sergio', 'Gabriel', 'Luca', 'Jorge', 'Dario',
  'Iker', 'Samuel', 'Eric', 'Adam', 'Hector', 'Francisco', 'Rodrigo', 'Jesus', 'Pau', 'Jaime',
  'Victor', 'Aitor', 'Ruben', 'Guillermo', 'Pol', 'Rafael', 'Joel', 'Alberto', 'Pedro', 'Raul',
  'Luis', 'Ivan', 'Fernando', 'Oscar', 'Rayan', 'Andres', 'Alonso', 'Biel', 'Nil', 'Arnau'
];
const SPAIN_FEMALE_FIRST_NAMES = [
  'Lucia', 'Sofia', 'Martina', 'Maria', 'Julia', 'Paula', 'Valeria', 'Emma', 'Daniela', 'Carla',
  'Alma', 'Olivia', 'Sara', 'Carmen', 'Vega', 'Mia', 'Lara', 'Alba', 'Noa', 'Lola',
  'Chloe', 'Claudia', 'Elena', 'Valentina', 'Ines', 'Aitana', 'Laia', 'Irene', 'Candela', 'Vera',
  'Adriana', 'Jimena', 'Nora', 'Triana', 'Alejandra', 'Marina', 'Celia', 'Ariadna', 'Rocio', 'Nerea',
  'Marta', 'Abril', 'Blanca', 'Helena', 'Isabel', 'Alicia', 'Lia', 'Ana', 'Angela', 'Clara',
  'Cristina', 'Zoe', 'Eva', 'Laura', 'Natalia', 'Berta', 'Ona', 'Andrea', 'Beatriz', 'Patricia',
  'Nuria', 'Miriam', 'Raquel', 'Silvia', 'Cayetana', 'Ainhoa', 'Elisa', 'Mar', 'Gala', 'Carlota'
];
const SPAIN_LAST_NAMES = [
  'Garcia', 'Rodriguez', 'Gonzalez', 'Fernandez', 'Lopez', 'Martinez', 'Sanchez', 'Perez', 'Gomez', 'Martin',
  'Jimenez', 'Hernandez', 'Ruiz', 'Diaz', 'Moreno', 'Munoz', 'Alvarez', 'Romero', 'Gutiérrez', 'Alonso',
  'Navarro', 'Torres', 'Dominguez', 'Ramos', 'Vazquez', 'Ramirez', 'Gil', 'Serrano', 'Morales', 'Molina',
  'Blanco', 'Suarez', 'Castro', 'Ortega', 'Delgado', 'Ortiz', 'Marin', 'Rubio', 'Nunez', 'Medina',
  'Sanz', 'Castillo', 'Iglesias', 'Cortes', 'Garrido', 'Santos', 'Guerrero', 'Lozano', 'Cano', 'Cruz',
  'Mendez', 'Flores', 'Prieto', 'Herrera', 'Pena', 'Leon', 'Marquez', 'Cabrera', 'Gallego', 'Calvo',
  'Vidal', 'Campos', 'Reyes', 'Vega', 'Fuentes', 'Carrasco', 'Diez', 'Aguilar', 'Caballero', 'Nieto'
];

type Country = 'UK' | 'Kenya' | 'Germany' | 'Australia' | 'USA' | 'Canada' | 'India' | 'France' | 'Italy' | 'Ireland' | 'Austria' | 'Malaysia' | 'Bangladesh' | 'Taiwan' | 'Spain';

const usedNames = new Set<string>();

const SCHOOL_ADDRESS_MAP: Record<string, { city: string, address: string, postcode: string, country: Country }> = {
  'Durham University': { city: 'Durham, UK', address: 'The Palatine Centre, Stockton Road, Durham', postcode: 'DH1 3LE', country: 'UK' },
  'Leith School of Art': { city: 'Edinburgh, Scotland, UK', address: '25 North Junction Street, Edinburgh', postcode: 'EH6 6HW', country: 'UK' },
  'Arden University': { city: 'Coventry, UK', address: 'Arden House, Middlemarch Park, Coventry', postcode: 'CV3 4FJ', country: 'UK' },
  'Rydon Community College': { city: 'Pulborough, UK', address: 'Rock Road, Storrington, Pulborough, West Sussex', postcode: 'RH20 3AA', country: 'UK' },
  'SSG College': { city: 'Bedford, UK', address: 'Alexander Sports Hall, Sidney Road, Bedford', postcode: 'MK40 2BQ', country: 'UK' },
  'MDA College': { city: 'Leeds, UK', address: 'York House, Leeds', postcode: 'LS3 1JY', country: 'UK' },
  'ROC College': { city: 'Truro, UK', address: 'College Road, Truro, Cornwall', postcode: 'TR1 3XX', country: 'UK' },
  'Tend Training Ltd': { city: 'Birmingham, UK', address: 'Floor 5, 156 Great Charles Street, Queensway, Birmingham', postcode: 'B3 3HN', country: 'UK' },
  'Tenax Schools Trust': { city: 'Tunbridge Wells, UK', address: 'Culverden Down, Tunbridge Wells, Kent', postcode: 'TN4 9SH', country: 'UK' },
  'Tennis Avenue School': { city: 'Surrey, UK', address: 'Manor Park, Malden Road, New Malden, Surrey', postcode: 'KT3 6AU', country: 'UK' },
  'Instep UK': { city: 'Warrington, UK', address: 'St James Business Centre, Wilderspool Causeway, Warrington', postcode: 'WA4 6PS', country: 'UK' },
  'CFA Institute': { city: 'London, UK', address: 'Floor 7, 67 Lombard Street, London', postcode: 'EC3V 9LJ', country: 'UK' },
  'InspireU': { city: 'Boston, UK', address: 'Focus 1, Mill Road, Boston, Lincolnshire', postcode: 'PE21 0HF', country: 'UK' },
  'Star Institute': { city: 'Blackburn, UK', address: 'Shadsworth Road, Blackburn, Lancashire', postcode: 'BB1 2HT', country: 'UK' },
  'SANS Institute UK': { city: 'Swansea, UK', address: 'PO Box 124, Swansea', postcode: 'SA3 9BB', country: 'UK' },
  'The SMAE Institute': { city: 'Maidenhead, UK', address: 'The New Hall, 149 Bath Road, Maidenhead, Berkshire', postcode: 'SL6 4LA', country: 'UK' },
  'Caramel Rock': { city: 'London, UK', address: '17-18 Lower Dock Walk, London', postcode: 'E16 2GT', country: 'UK' },
  'Rochdale Training': { city: 'Rochdale, UK', address: 'Fishwick Street, Rochdale', postcode: 'OL16 5NA', country: 'UK' },
  'Rock Hall School': { city: 'Alnwick, UK', address: 'Rock Village, Alnwick, Northumberland', postcode: 'NE66 3SB', country: 'UK' },
  'Roch C.P. School': { city: 'Pembrokeshire, UK', address: 'Roch, Haverfordwest, Pembrokeshire', postcode: 'SA62 6JU', country: 'UK' },
  'Mayfield College, Paignton': { city: 'Paignton, UK', address: 'Preston Down Road, Paignton, Devon', postcode: 'TQ3 1RN', country: 'UK' },
  'Red Moor School': { city: 'Lanlivery, Cornwall, UK', address: 'Churchtown Farm, Lanlivery, Bodmin, Cornwall', postcode: 'PL30 5BT', country: 'UK' },
  'Roehampton Hospital School': { city: 'London, UK', address: 'The Priory Hospital Roehampton, Priory Lane, London', postcode: 'SW15 5JJ', country: 'UK' },
  'FE Business Limited': { city: 'London, UK', address: '1 Long Lane, London', postcode: 'SE1 4PG', country: 'UK' },
  'Kent Business College': { city: 'Weavering, Maidstone, UK', address: 'Maidstone Innovation Centre, Gidds Pond Way, Weavering, Maidstone', postcode: 'ME14 5FY', country: 'UK' },
  'Reed Business School': { city: 'Little Compton, UK', address: 'The Manor, Little Compton, Moreton-in-Marsh, Gloucestershire', postcode: 'GL56 0RZ', country: 'UK' },
  'Glas Business Solutions': { city: 'Pontypridd, Wales, UK', address: 'Unit 18, Business Development Centre, Main Avenue, Treforest Industrial Estate, Pontypridd', postcode: 'CF37 5UR', country: 'UK' },
  'CIPS Business Training': { city: 'Accrington, UK', address: 'Red Rose Court, Clayton Business Park, Accrington, Lancashire', postcode: 'BB5 5JR', country: 'UK' },
  'Online Business School': { city: 'Coventry, UK', address: 'Shillingwood House, Westwood Way, Coventry', postcode: 'CV4 8JZ', country: 'UK' },
  'Liverpool Business College': { city: 'Liverpool, UK', address: '4th Floor, Yorkshire House, 18 Chapel Street, Liverpool', postcode: 'L3 9AG', country: 'UK' },
  'University of Limerick': { city: 'Limerick, Ireland', address: 'Castletroy, Limerick', postcode: 'V94 T9PX', country: 'Ireland' },
  'University of Galway': { city: 'Galway, Ireland', address: 'University Rd, Galway', postcode: 'H91 TK33', country: 'Ireland' },
  'National University of Ireland': { city: 'Dublin, Ireland', address: '49 Merrion Square E, Dublin 2', postcode: 'D02 V632', country: 'Ireland' },
  'Trinity University': { city: 'Dublin, Ireland', address: 'College Green, Dublin 2', postcode: 'D02 PN40', country: 'Ireland' },
  'Deutsche Pop Wien': { city: 'Vienna, Austria', address: 'Gürtelstraße 27, 1150 Wien', postcode: '1150', country: 'Austria' },
  'Borg Murau': { city: 'Murau, Austria', address: 'Bundesstraße 7, 8850 Murau', postcode: '8850', country: 'Austria' },
  'BRG-Viktring': { city: 'Klagenfurt, Austria', address: 'Stiftsgebaeude 1, 9073 Klagenfurt-Viktring', postcode: '9073', country: 'Austria' },
  'University of Innsbruck': { city: 'Innsbruck, Austria', address: 'Innrain 52, 6020 Innsbruck', postcode: '6020', country: 'Austria' },
  'University of Vienna': { city: 'Vienna, Austria', address: 'Universitätsring 1, 1010 Wien', postcode: '1010', country: 'Austria' },
  'University of Leoben': { city: 'Leoben, Austria', address: 'Franz-Josef-Straße 18, 8700 Leoben', postcode: '8700', country: 'Austria' },
  'University of Klagenfurt': { city: 'Klagenfurt, Austria', address: 'Universitätsstraße 65-67, 9020 Klagenfurt', postcode: '9020', country: 'Austria' },
  'Kenya Medical Training College (Kakamega)': { city: 'Kakamega, Kenya', address: 'P.O. Box 535, Kakamega', postcode: '50100', country: 'Kenya' },
  'Alliance High School': { city: 'Kikuyu, Kenya', address: 'P.O. Box 7-00602, Kikuyu', postcode: '00602', country: 'Kenya' },
  'Maseno University': { city: 'Maseno, Kenya', address: 'Private Bag, Maseno', postcode: '40105', country: 'Kenya' },
  'Masinde Muliro University': { city: 'Kakamega, Kenya', address: 'Kakamega-Webuye Road, P.O. Box 190', postcode: '50100', country: 'Kenya' },
  'Masinde Muliro University of Science and Technology': { city: 'Kakamega, Kenya', address: 'Kakamega-Webuye Road, P.O. Box 190', postcode: '50100', country: 'Kenya' },
  'Salem Community School': { city: 'Salem, Germany', address: 'Schlossbezirk 1, 88682 Salem', postcode: '88682', country: 'Germany' },
  'Shepherd School': { city: 'Rendsburg, Germany', address: 'Am Stadtsee 1, 24768 Rendsburg', postcode: '24768', country: 'Germany' },
  'Fichteschule': { city: 'Weida, Germany', address: 'Schloßberg 1, 07570 Weida', postcode: '07570', country: 'Germany' },
  'JurGrad gGmbH': { city: 'Munster, Germany', address: 'Königsstraße 47, 48143 Münster', postcode: '48143', country: 'Germany' },
  'oeoemrang-Skuul': { city: 'Nebel, Germany', address: 'Uasterstigh 43, 25946 Nebel', postcode: '25946', country: 'Germany' },
  'Fritz-Henßler-Berufskolleg': { city: 'Dortmund, Germany', address: 'Brügmannstraße 21', postcode: '44135', country: 'Germany' },
  'Luise-Henriette-Gymnasium': { city: 'Berlin, Germany', address: 'Germaniastraße 4-6', postcode: '12099', country: 'Germany' },
  'Städtisches Gymnasium Hennef': { city: 'Hennef, Germany', address: 'Fritz-Jacobi-Straße 10', postcode: '53773', country: 'Germany' },
  'MeisterCampus': { city: 'Köln, Germany', address: 'Köhlstraße 8', postcode: '50827', country: 'Germany' },
  'Meine Fernakademie': { city: 'Lippstadt, Germany', address: 'Bremer Straße 12', postcode: '59557', country: 'Germany' },
  'Jade College': { city: 'Elsfleth, Germany', address: 'Weserstraße 52', postcode: '26931', country: 'Germany' },
  'Hansa College': { city: 'Hamburg, Germany', address: 'Von-Essen-Straße 82', postcode: '22081', country: 'Germany' },
  'Driland College': { city: 'Gronau, Germany', address: 'Konrad-Adenauer-Straße 85', postcode: '48599', country: 'Germany' },
  'Cusanos College': { city: 'Bernkastel-Kues, Germany', address: 'Cusanusstraße 2', postcode: '54470', country: 'Germany' },
  'Explorer Community': { city: 'Gera, Germany', address: 'Friedericistraße 8a', postcode: '07545', country: 'Germany' },
  'NBS School Community': { city: 'Rödermark, Germany', address: 'Kapellenstraße 12', postcode: '63322', country: 'Germany' },
  'Mali Community School': { city: 'Biberach an der Riss, Germany', address: 'Adenauerallee 30', postcode: '88400', country: 'Germany' },
  'Community College Haar': { city: 'Haar, Germany', address: 'Münchener Straße 3', postcode: '85540', country: 'Germany' },
  'Cornerstone Community': { city: 'Dubbo, Australia', address: '123 Macquarie St, Dubbo', postcode: '2830', country: 'Australia' },
  'Cranbourne East Secondary College': { city: 'Cranbourne East, VIC, Australia', address: '50 Hunt Club Blvd', postcode: '3977', country: 'Australia' },
  'Bond University': { city: 'Gold Coast, QLD, Australia', address: '14 University Dr, Robina', postcode: '4226', country: 'Australia' },
  'University of Tasmania': { city: 'Hobart, TAS, Australia', address: 'Churchill Ave, Hobart', postcode: '7005', country: 'Australia' },
  'Curtin University': { city: 'Bentley, WA, Australia', address: 'Kent St, Bentley', postcode: '6102', country: 'Australia' },
  'University of Canberra': { city: 'Canberra, ACT, Australia', address: '11 Kirinari St, Bruce', postcode: '2617', country: 'Australia' },
  'University of murdoch': { city: 'Perth, WA, Australia', address: '90 South St, Murdoch', postcode: '6150', country: 'Australia' },
  'University of Wollongong': { city: 'Wollongong, NSW, Australia', address: 'Northfields Ave, Wollongong', postcode: '2522', country: 'Australia' },
  'Mini Bambini Early Learning Centre': { city: 'Sydney, NSW, Australia', address: '15 Bambini Way, Sydney', postcode: '2000', country: 'Australia' },
  'Northfield University': { city: 'Boston, MA, USA', address: '750 University Avenue, Boston, MA', postcode: '02115', country: 'USA' },
  'Coe College': { city: 'Cedar Rapids, IA, USA', address: '1220 1st Ave NE, Cedar Rapids, IA', postcode: '52402', country: 'USA' },
  'Houston Christian University': { city: 'Houston, TX, USA', address: '7502 Fondren Rd, Houston, TX', postcode: '77074', country: 'USA' },
  'Newport State University': { city: 'Newport, RI, USA', address: '100 Bellevue Ave, Newport, RI', postcode: '02840', country: 'USA' },
  'William Penn High School': { city: 'New Castle, DE, USA', address: '713 E Basin Rd, New Castle, DE', postcode: '19720', country: 'USA' },
  'Stanford University': { city: 'Stanford, CA, USA', address: '450 Jane Stanford Way, Stanford, CA', postcode: '94305', country: 'USA' },
  'Harvard University': { city: 'Cambridge, MA, USA', address: 'Massachusetts Hall, Cambridge, MA', postcode: '02138', country: 'USA' },
  'Brigham Young University': { city: 'Provo, UT, USA', address: 'Campus Dr, Provo, UT', postcode: '84602', country: 'USA' },
  'Utah State University': { city: 'Logan, UT, USA', address: 'Old Main Hill, Logan, UT', postcode: '84322', country: 'USA' },
  'Hobart and William Smith Colleges': { city: 'Geneva, NY, USA', address: '300 Pulteney St, Geneva, NY', postcode: '14456', country: 'USA' },
  'Elizabeth Seton High School': { city: 'Bladensburg, MD, USA', address: '5715 Emerson Street, Bladensburg, MD', postcode: '20710', country: 'USA' },
  'Cole Co. R-I Middle': { city: 'Russellville, MO, USA', address: '13600 Route C, Russellville, MO', postcode: '65074', country: 'USA' },
  'Commack Middle School': { city: 'Commack, NY, USA', address: '700 Townline Rd, Commack, NY', postcode: '11725', country: 'USA' },
  'Cohagen School': { city: 'Cohagen, MT, USA', address: '100 School St, Cohagen, MT', postcode: '59322', country: 'USA' },
  'Coalfield School': { city: 'Coalfield, TN, USA', address: '1720 Coalfield Rd, Coalfield, TN', postcode: '37719', country: 'USA' },
  'Mona School': { city: 'Mona, UT, USA', address: '150 S 100 E, Mona, UT', postcode: '84645', country: 'USA' },
  'Deary School': { city: 'Deary, ID, USA', address: '502 1st Ave, Deary, ID', postcode: '83823', country: 'USA' },
  'The University of Texas at Austin': { city: 'Austin, TX, USA', address: '110 Inner Campus Dr, Austin, TX', postcode: '78712', country: 'USA' },
  'University of Texas at Austin': { city: 'Austin, TX, USA', address: '110 Inner Campus Dr, Austin, TX', postcode: '78712', country: 'USA' },
  'Park University': { city: 'Parkville, MO', address: '8700 NW River Park Dr', postcode: '64152', country: 'USA' },
  'Eastbridge University': { city: 'Cambridge, MA, USA', address: '100 University Bridge Way, Cambridge, MA', postcode: '02138', country: 'USA' },
  'Hudson County Community College': { city: 'Jersey City, NJ, USA', address: '70 Sip Ave, Jersey City, NJ', postcode: '07306', country: 'USA' },
  'Mercer County Community College': { city: 'West Windsor, NJ, USA', address: '1200 Old Trenton Rd, West Windsor, NJ', postcode: '08550', country: 'USA' },
  'Mercer county Community college': { city: 'West Windsor, NJ, USA', address: '1200 Old Trenton Rd, West Windsor, NJ', postcode: '08550', country: 'USA' },
  'University of Houston': { city: 'Houston, TX, USA', address: '4800 Calhoun Rd, Houston, TX', postcode: '77004', country: 'USA' },
  'University of Guam': { city: 'Mangilao, GU, USA', address: '303 University Dr, Mangilao, GU', postcode: '96923', country: 'USA' },
  'Lee University': { city: 'Cleveland, TN, USA', address: '1120 N Ocoee St, Cleveland, TN', postcode: '37311', country: 'USA' },
  'Air University': { city: 'Montgomery, AL, USA', address: '55 LeMay Plaza, Montgomery, AL', postcode: '36112', country: 'USA' },
  'Air University (US)': { city: 'Montgomery, AL, USA', address: '55 LeMay Plaza, Montgomery, AL', postcode: '36112', country: 'USA' },
  'AIR University': { city: 'Montgomery, AL, USA', address: '55 LeMay Plaza, Montgomery, AL', postcode: '36112', country: 'USA' },
  'AIR University (US)': { city: 'Montgomery, AL, USA', address: '55 LeMay Plaza, Montgomery, AL', postcode: '36112', country: 'USA' },
  'Air University (USA)': { city: 'Montgomery, AL, USA', address: '55 LeMay Plaza, Montgomery, AL', postcode: '36112', country: 'USA' },
  'United States Air Force Air University': { city: 'Montgomery, AL, USA', address: '55 LeMay Plaza, Montgomery, AL', postcode: '36112', country: 'USA' },
  'Air University - Maxwell AFB': { city: 'Montgomery, AL, USA', address: '55 LeMay Plaza, Montgomery, AL', postcode: '36112', country: 'USA' },
  'Ross University': { city: 'North Brunswick, NJ, USA', address: '630 US-1, North Brunswick, NJ', postcode: '08902', country: 'USA' },
  'ADEN University': { city: 'Miami, FL, USA', address: '2121 Ponce de Leon Blvd, Coral Gables, FL', postcode: '33134', country: 'USA' },
  'Duke University': { city: 'Durham, NC, USA', address: '2020 Campus Dr, Durham, NC', postcode: '27708', country: 'USA' },
  'University City': { city: 'University City, MO, USA', address: '6800 Delmar Blvd, University City, MO', postcode: '63130', country: 'USA' },
  'Med College': { city: 'Hialeah, FL, USA', address: '3418 W 84th St, Suite 106, Hialeah, FL', postcode: '33018', country: 'USA' },
  'PEA College': { city: 'Exeter, NH, USA', address: '20 Main St, Exeter, NH', postcode: '03833', country: 'USA' },
  'Erie Community College': { city: 'Buffalo, NY, USA', address: '121 Ellicott St, Buffalo, NY', postcode: '14203', country: 'USA' },
  'Pitt Community College': { city: 'Winterville, NC, USA', address: '169 Bulldog Run, Winterville, NC', postcode: '28590', country: 'USA' },
  'Yuba Community College': { city: 'Marysville, CA, USA', address: '2088 N Beale Rd, Marysville, CA', postcode: '95901', country: 'USA' },
  'Polk Community College': { city: 'Winter Haven, FL, USA', address: '999 Ave H NE, Winter Haven, FL', postcode: '33881', country: 'USA' },
  'Pima Community College': { city: 'Tucson, AZ, USA', address: '4905 E Broadway Blvd, Tucson, AZ', postcode: '85709', country: 'USA' },
  'Community Day (Sanger)': { city: 'Sanger, CA, USA', address: '818 L St, Sanger, CA', postcode: '93657', country: 'USA' },
  'Community Day (South San Francisco)': { city: 'South San Francisco, CA, USA', address: '201 W Orange Ave, South San Francisco, CA', postcode: '94080', country: 'USA' },
  'Community Day (Benicia)': { city: 'Benicia, CA, USA', address: '426 East K St, Benicia, CA', postcode: '94510', country: 'USA' },
  'Community Day (Sunnyvale)': { city: 'Sunnyvale, CA, USA', address: '589 W Fremont Ave, Sunnyvale, CA', postcode: '94087', country: 'USA' },
  'Community High': { city: 'Laddonia, MO, USA', address: '35063 Highway BB, Laddonia, MO', postcode: '63352', country: 'USA' },
  'Eureka Community': { city: 'Eureka, CA, USA', address: '1820 6th St, Eureka, CA', postcode: '95501', country: 'USA' },
  'Community School': { city: 'Beaverton, OR, USA', address: '1841 SW Merlo Dr, Beaverton, OR', postcode: '97006', country: 'USA' },
  'Community Academy': { city: 'Jamaica Plain, MA, USA', address: '25 Glen Rd, Jamaica Plain, MA', postcode: '02130', country: 'USA' },
  "Marin's Community": { city: 'San Rafael, CA, USA', address: '1111 Las Gallinas Ave, San Rafael, CA', postcode: '94913', country: 'USA' },
  "St. Philip's College - Alamo Colleges": { city: 'San Antonio, TX, USA', address: '1801 Martin Luther King Dr, San Antonio, TX', postcode: '78203', country: 'USA' },
  'CAMS (Carson)': { city: 'Carson, CA, USA', address: '1000 E Victoria St, Carson, CA', postcode: '90747', country: 'USA' },
  'CAMS (Canandaigua)': { city: 'Canandaigua, NY, USA', address: '215 Granger St, Canandaigua, NY', postcode: '14424', country: 'USA' },
  'CAMHS': { city: 'Moweaqua, IL, USA', address: '229 E Pine St, Moweaqua, IL', postcode: '62550', country: 'USA' },
  'Camp Avery Park Camp': { city: 'Troy, MO, USA', address: '198 Avery Ln, Troy, MO', postcode: '63379', country: 'USA' },
  'Campbell H S': { city: 'Campbell, TX, USA', address: '409 W North St, Campbell, TX', postcode: '75422', country: 'USA' },
  'Camel': { city: 'New London, CT, USA', address: '270 Mohegan Ave, New London, CT', postcode: '06320-4196', country: 'USA' },
  'Tannersville Campus-Main Campus': { city: 'Tannersville, PA, USA', address: '2411 Route 715, Tannersville, PA', postcode: '18372', country: 'USA' },
  'CAM the Ram': { city: 'Fort Collins, CO, USA', address: '102 Administration Building, Fort Collins, CO', postcode: '80523-0100', country: 'USA' },
  'MANC': { city: 'Olathe, KS, USA', address: '2030 E College Way, Olathe, KS', postcode: '66062-1899', country: 'USA' },
  'Manhattan Institute of Management': { city: 'New York, NY, USA', address: '110 William St, New York, NY', postcode: '10038', country: 'USA' },
  'Carbondale Comm H S': { city: 'Carbondale, IL, USA', address: '1301 E Walnut St, Carbondale, IL', postcode: '62901', country: 'USA' },
  'County Community': { city: 'Mariposa, CA, USA', address: '5171 Silva Rd, Mariposa, CA', postcode: '95338', country: 'USA' },
  'Salinas Community': { city: 'Salinas, CA, USA', address: '615 Leslie Dr, Salinas, CA', postcode: '93906', country: 'USA' },
  'Commodores': { city: 'Perryopolis, PA, USA', address: '142 Constitution St, Perryopolis, PA', postcode: '15473', country: 'USA' },
  'Global Community Hs': { city: 'Las Vegas, NV, USA', address: '1725 S Maryland Pkwy, Las Vegas, NV', postcode: '89104', country: 'USA' },
  'Commandos': { city: 'Chicago, IL, USA', address: '3250 W Adams St, Chicago, IL', postcode: '60624', country: 'USA' },
  'Commodore': { city: 'Bayside, NY, USA', address: '32-24 Corporal Kennedy St, Bayside, NY', postcode: '11361', country: 'USA' },
  'Gateway Community Day': { city: 'Redding, CA, USA', address: '17752 Shasta Dam Blvd, Shasta Lake, CA', postcode: '96019', country: 'USA' },
  'Mission Community Day': { city: 'Corcoran, CA, USA', address: '1128 S Dairy Ave, Corcoran, CA', postcode: '93212', country: 'USA' },
  'Hamilton Community Day': { city: 'Hamilton City, CA, USA', address: '535 Sacramento Ave, Hamilton City, CA', postcode: '95951', country: 'USA' },
  'Westdale Secondary School': { city: 'Hamilton, ON, Canada', address: '700 Main St W, Hamilton, ON', postcode: 'L8S 1A5', country: 'Canada' },
  'Brandon University': { city: 'Brandon, MB, Canada', address: '270 18th St, Brandon, MB', postcode: 'R7A 6A9', country: 'Canada' },
  'York University': { city: 'Toronto, ON, Canada', address: '4700 Keele St, Toronto, ON', postcode: 'M3J 1P3', country: 'Canada' },
  'Assumption University': { city: 'Windsor, ON, Canada', address: '400 Huron Church Rd, Windsor, ON', postcode: 'N9B 3P4', country: 'Canada' },
  'McMaster University': { city: 'Hamilton, ON, Canada', address: '1280 Main St W, Hamilton, ON', postcode: 'L8S 4L8', country: 'Canada' },
  'Huntington University': { city: 'Sudbury, ON, Canada', address: '935 Ramsey Lake Rd, Sudbury, ON', postcode: 'P3E 2C6', country: 'Canada' },
  'DelMar College': { city: 'Red Deer, AB, Canada', address: '4813 50 St, Red Deer, AB', postcode: 'T4N 1X4', country: 'Canada' },
  'Cargair, St-Hubert': { city: 'Saint-Hubert, QC, Canada', address: '4800 Route de l\'Aéroport, Saint-Hubert, QC', postcode: 'J3Y 8Y9', country: 'Canada' },
  'Kikino School': { city: 'Kikino, AB, Canada', address: 'General Delivery, Kikino, AB', postcode: 'T0A 2B0', country: 'Canada' },
  'Cegep Limoilou': { city: 'Quebec City, QC, Canada', address: '1300 8e Ave, Québec, QC', postcode: 'G1J 5L5', country: 'Canada' },
  'Dental Dynamic Institute': { city: 'Red Deer, AB, Canada', address: '4813 50 St, Red Deer, AB', postcode: 'T4N 1X4', country: 'Canada' },
  'Kikkawa College': { city: 'Toronto, ON, Canada', address: '2736 Danforth Ave, Toronto, ON', postcode: 'M4C 1L7', country: 'Canada' },
  'Kootenay Columbia College': { city: 'Burnaby, BC, Canada', address: '4501 Kingsway, Burnaby, BC', postcode: 'V5H 2A9', country: 'Canada' },
  'Cegep Gerald-Godin': { city: 'Sainte-Genevieve, QC, Canada', address: '15615 Boul Gouin O, Sainte-Geneviève, QC', postcode: 'H9H 5K8', country: 'Canada' },
  'École Mathieu-Martin': { city: 'Dieppe, NB, Canada', address: '511 Champlain St, Dieppe, NB', postcode: 'E1A 1P2', country: 'Canada' },
  'Ottawa School of Art': { city: 'Ottawa, ON, Canada', address: '35 George St, Ottawa, ON', postcode: 'K1N 8W5', country: 'Canada' },
  'Victoria School of the Arts': { city: 'Edmonton, AB, Canada', address: '10210 108 Ave NW, Edmonton, AB', postcode: 'T5H 1A8', country: 'Canada' },
  'Victoria school of The arts': { city: 'Edmonton, AB, Canada', address: '10210 108 Ave NW, Edmonton, AB', postcode: 'T5H 1A8', country: 'Canada' },
  'Etobicoke School of the Arts': { city: 'Etobicoke, ON, Canada', address: '675 Royal York Rd, Etobicoke, ON', postcode: 'M8Y 2T1', country: 'Canada' },
  'Ace Community College': { city: 'Surrey, BC, Canada', address: '10362 King George Blvd, Surrey, BC', postcode: 'V3T 2W5', country: 'Canada' },
  'York Community College': { city: 'Surrey, BC, Canada', address: '13766 72 Ave, Surrey, BC', postcode: 'V3W 2P4', country: 'Canada' },
  'Delta Community College': { city: 'Delta, BC, Canada', address: '4750 57 St, Delta, BC', postcode: 'V4K 3C9', country: 'Canada' },
  'Vancouver Community College': { city: 'Vancouver, BC, Canada', address: '1155 E Broadway, Vancouver, BC', postcode: 'V5T 4V5', country: 'Canada' },
  'Northwest Community College': { city: 'Terrace, BC, Canada', address: '5331 McConnell Ave, Terrace, BC', postcode: 'V8G 4X2', country: 'Canada' },
  'Degloor College Degloor': { city: 'Deglur, Maharashtra, India', address: 'Deglur, Nanded, Maharashtra', postcode: '431717', country: 'India' },
  'FEEDS College': { city: 'Hengbung, Manipur, India', address: 'Hengbung, Senapati, Manipur', postcode: '795129', country: 'India' },
  'Tihu College': { city: 'Nalbari, Assam, India', address: 'Tihu, Nalbari, Assam', postcode: '781371', country: 'India' },
  'Tikrikilla College': { city: 'West Garo Hills, Meghalaya, India', address: 'Tikrikilla, West Garo Hills, Meghalaya', postcode: '794109', country: 'India' },
  'DIET Dibrugarh': { city: 'Dibrugarh, Assam, India', address: 'Chowkidingee, Dibrugarh, Assam', postcode: '786001', country: 'India' },
  'Dibru College': { city: 'Dibrugarh, Assam, India', address: 'Dibrugarh, Assam', postcode: '786001', country: 'India' },
  'Lycée Delamare-Deboutteville': { city: 'Forges-les-Eaux, France', address: '1 Rue du Lycée, Forges-les-Eaux', postcode: '76440', country: 'France' },
  'Terre & Feu': { city: 'Lille, France', address: '12 Rue de Lille, Lille', postcode: '59000', country: 'France' },
  'Hiloza': { city: 'Andrézieux-Bouthéon, France', address: '5 Rue de la Loire, Andrézieux-Bouthéon', postcode: '42160', country: 'France' },
  'Ecole Kienz': { city: 'Marcq-en-Baroeul, France', address: '8 Rue de Marcq, Marcq-en-Baroeul', postcode: '59700', country: 'France' },
  'MFR Vernines': { city: 'Vernines, France', address: 'Le Bourg, Vernines', postcode: '63210', country: 'France' },
  'Next Advance': { city: 'Paris, France', address: '15 Rue de Paris, Paris', postcode: '75000', country: 'France' },
  'School of Arts and Technology': { city: 'Paris, France', address: '10 Rue de Penthièvre, Paris', postcode: '75008', country: 'France' },
  'School of Art of Lorraine': { city: 'Metz, France', address: '1 Rue de la Citadelle, Metz', postcode: '57000', country: 'France' },
  'College Le college autrement': { city: 'Larmor-Baden, France', address: '2 Rue du Moulin, Larmor-Baden', postcode: '56870', country: 'France' },
  'SAAN College': { city: 'Goyave, France', address: 'Route de Moreau, Goyave', postcode: '97128', country: 'France' },
  'Wani College': { city: 'Houailou, France', address: 'BP 12, Route Territoriale, Houaïlou', postcode: '98816', country: 'France' },
  'Plum College': { city: 'Mont-Dore, France', address: 'Rue des Écoles, Plum, Le Mont-Dore', postcode: '98809', country: 'France' },
  'Yate College': { city: 'Yate, France', address: 'Route Tribale, Yaté', postcode: '98834', country: 'France' },
  'Titan College': { city: 'Le Port, France', address: 'Rue Ambroise Croizat, Le Port', postcode: '97420', country: 'France' },
  'Bebel College': { city: 'Sainte-Rose, France', address: 'Cité Bébel, Sainte-Rose', postcode: '97115', country: 'France' },
  'Collège Titan': { city: 'Le Port, France', address: '14 Avenue de la Commune de Paris, Le Port', postcode: '97420', country: 'France' },
  'Paris School of Business': { city: 'Paris, France', address: '59 Rue Nationale, Paris', postcode: '75013', country: 'France' },
  'EKLYA School of Business': { city: 'Lyon, France', address: '23 Avenue Guy de Collongue, Écully, Lyon', postcode: '69130', country: 'France' },
  'National School of Business': { city: 'Paris, France', address: '45 Avenue de la Grande Armée, Paris', postcode: '75016', country: 'France' },
  'IGENSIA School of Business': { city: 'Paris, France', address: '12 Rue Alexandre Parodi, Paris', postcode: '75010', country: 'France' },
  'Rennes School of Business': { city: 'Rennes, France', address: '2 Rue Robert d\'Arbrissel, Rennes', postcode: '35065', country: 'France' },
  'School of La Monne': { city: 'Saint-Saturnin, France', address: '6 Place de la Monne, Saint-Saturnin', postcode: '63450', country: 'France' },
  'School Of La Fraternité': { city: 'Ambilly, France', address: '24 Rue de la Fraternité, Ambilly', postcode: '74100', country: 'France' },
  'University of Law': { city: 'Nantes, France', address: 'Chemin de la Censive du Tertre, Nantes', postcode: '44313', country: 'France' },
  'Lycée UFA': { city: 'Sélestat, France', address: '6 Avenue Schweisguth, Sélestat', postcode: '67600', country: 'France' },
  'Lycée du Barp': { city: 'Le Barp, France', address: '6 Rue des Bouvreuils, Le Barp', postcode: '33114', country: 'France' },
  'Lycée Sévigné (Compiègne)': { city: 'Compiègne, France', address: '20 Rue de la Sous-Préfecture, Compiègne', postcode: '60200', country: 'France' },
  'Lycée Marianne': { city: 'Villeneuve-le-Roi, France', address: '38 Avenue Le Foll, Villeneuve-le-Roi', postcode: '94290', country: 'France' },
  'Lycée Sévigné (Saint-Étienne)': { city: 'Saint-Étienne, France', address: '29 Rue Michelet, Saint-Étienne', postcode: '42000', country: 'France' },
  'Lycée Thionville': { city: 'Thionville, France', address: '17 Avenue Clémenceau, Thionville', postcode: '57100', country: 'France' },
  'Lycée Freyssinet': { city: 'Verdun, France', address: '6 Avenue du Président Kennedy, Verdun', postcode: '55100', country: 'France' },
  'Lycée Lamartine': { city: 'Paris, France', address: '121 Rue du Faubourg-Poissonnière, Paris', postcode: '75009', country: 'France' },
  'Lycee Sasserno': { city: 'Nice, France', address: '1 Place Sasserno, Nice', postcode: '06000', country: 'France' },
  'Institute F2i': { city: 'Vincennes, France', address: '22 Rue des Vignerons, Vincennes', postcode: '94300', country: 'France' },
  'Institut nemo': { city: 'Paris, France', address: '40 Rue de la Colonie, Paris', postcode: '75013', country: 'France' },
  'Kiwi institute': { city: 'Clichy, France', address: '3 Avenue Anatole France, Clichy', postcode: '92110', country: 'France' },
  'Institut Monge': { city: 'Paris, France', address: '40 Rue de la Montagne Sainte-Geneviève, Paris', postcode: '75005', country: 'France' },
  'filea institut': { city: 'Schiltigheim, France', address: '1 Rue Jean Monnet, Schiltigheim', postcode: '67300', country: 'France' },
  'Institute of IADE': { city: 'Toulouse, France', address: '74 Voie du TOEC, Toulouse', postcode: '31059', country: 'France' },
  'Cannes Université': { city: 'Cannes, France', address: '10 B Avenue de Vallauris, Cannes', postcode: '06400', country: 'France' },
  'HESAM University': { city: 'Paris, France', address: '15 Rue Soufflot, Paris', postcode: '75005', country: 'France' },
  'Data University': { city: 'Bordeaux, France', address: '35 Avenue Abadie, Bordeaux', postcode: '33100', country: 'France' },
  'École 89': { city: 'Ferrières-en-Brie, France', address: '1 Avenue Joseph Froelicher, Ferrières-en-Brie', postcode: '77164', country: 'France' },
  'École Axe Sud': { city: 'Marseille, France', address: '9 Rue Fauchier, Marseille', postcode: '13002', country: 'France' },
  'École Hourdé': { city: 'Paris, France', address: '5 Rue Biot, Paris', postcode: '75017', country: 'France' },
  'École Jaelys': { city: 'Paris, France', address: '183 Rue de la Pompe, Paris', postcode: '75016', country: 'France' },
  'Ecole CATC': { city: 'Sainte-Foy-lès-Lyon, France', address: '38 Allée Jean Paul II, Sainte-Foy-lès-Lyon', postcode: '69110', country: 'France' },
  'Ecole GARTI': { city: 'Neuilly-sur-Seine, France', address: '20 Rue Madeleine Michelis, Neuilly-sur-Seine', postcode: '92200', country: 'France' },
  'Ecole elementaire privee Ecole du Luat': { city: 'Piscop, France', address: '1 Chemin du Luat, Piscop', postcode: '95350', country: 'France' },
  'Ecole Monteleger': { city: 'Montéléger, France', address: '9 Rue des Écoles, Montéléger', postcode: '26760', country: 'France' },
  'Vsm Cfa': { city: 'Gennevilliers, France', address: '20 Avenue des Lots Communaux, Gennevilliers', postcode: '92230', country: 'France' },
  'CFAAH': { city: 'Auzeville-Tolosane, France', address: '2 Route de Narbonne, Auzeville-Tolosane', postcode: '31320', country: 'France' },
  'Cfa Albi': { city: 'Albi, France', address: '195 Avenue Albert Thomas, Albi', postcode: '81000', country: 'France' },
  'CFA SDMI': { city: 'Massy, France', address: '20 Rue Ampère, Massy', postcode: '91300', country: 'France' },
  'Greta CFA': { city: 'La Roche-sur-Yon, France', address: '29 Boulevard Gaston Guitton, La Roche-sur-Yon', postcode: '85000', country: 'France' },
  'CFA CEFPF': { city: 'Paris, France', address: '19 Rue de la Justice, Paris', postcode: '75020', country: 'France' },
  'CFA Afipe': { city: 'Poissy, France', address: "7 Bis Enclos de l'Abbaye, Poissy", postcode: '78300', country: 'France' },
  'Cfa Alterline': { city: 'Lille, France', address: 'Place du Théâtre, Lille', postcode: '59800', country: 'France' },
  'Farmacia Bologna Unibo': { city: 'Bologna, Italy', address: 'Via Irnerio, 48', postcode: '40126', country: 'Italy' },
  'LICEO MINGHETTI Bologna': { city: 'Bologna, Italy', address: 'Via Nazario Sauro, 18', postcode: '40121', country: 'Italy' },
  'Università di Bologna': { city: 'Bologna, Italy', address: 'Via Zamboni, 33', postcode: '40126', country: 'Italy' },
  'Accademia Belle Arti Bologna': { city: 'Bologna, Italy', address: 'Via delle Belle Arti, 54', postcode: '40126', country: 'Italy' },
  'University of Bologna - Unibo': { city: 'Bologna, Italy', address: 'Via Zamboni, 33', postcode: '40126', country: 'Italy' },
  'Mila University': { city: 'Nilai, Malaysia', address: 'Persiaran Murni Barat, Putra Nilai', postcode: '71800', country: 'Malaysia' },
  'University Of Wales': { city: 'Kuala Lumpur, Malaysia', address: 'Jalan Sultan Ismail, Kuala Lumpur', postcode: '50250', country: 'Malaysia' },
  'University of Malaya': { city: 'Kuala Lumpur, Malaysia', address: 'Jln Prof. Diraja Ungku Abdul Aziz', postcode: '50603', country: 'Malaysia' },
  'Tanta university': { city: 'Kuala Lumpur, Malaysia', address: 'Jalan Ampang, Kuala Lumpur', postcode: '50450', country: 'Malaysia' },
  'Alexandria University': { city: 'Petaling Jaya, Malaysia', address: 'Jalan Utara, Petaling Jaya, Selangor', postcode: '46200', country: 'Malaysia' },
  'Sunway University': { city: 'Subang Jaya, Malaysia', address: '5 Jalan Universiti, Bandar Sunway', postcode: '47500', country: 'Malaysia' },
  'BRAC University': { city: 'Dhaka, Bangladesh', address: '66 Mohakhali', postcode: '1212', country: 'Bangladesh' },
  'Sainik School': { city: 'Rewa, Madhya Pradesh, India', address: 'Sainik School, Rewa', postcode: '486001', country: 'India' },
  'University of Life': { city: 'Dublin, Ireland', address: 'Student Desk, University of Life, Dublin', postcode: 'D04 V1W8', country: 'Ireland' },
  'International University': { city: 'Berlin, Germany', address: 'Campus International, Berlin', postcode: '10115', country: 'Germany' },
  'Northwood Academy': { city: 'Charleston, SC, USA', address: '8450 Rivers Ave, North Charleston, SC', postcode: '29406', country: 'USA' },
  'Beant College of Engineering & Technology': { city: 'Gurdaspur, Punjab, India', address: 'Bariar, Gurdaspur, Punjab', postcode: '143521', country: 'India' },
  'SRM TRP Engineering College': { city: 'Tiruchirappalli, Tamil Nadu, India', address: 'NH 45, Irungalur, Tiruchirappalli', postcode: '621105', country: 'India' },
  "St. Stephen's College": { city: 'Delhi, India', address: 'University Enclave, North Campus, Delhi', postcode: '110007', country: 'India' },
  'Stella Maris College': { city: 'Chennai, Tamil Nadu, India', address: '17 Cathedral Rd, Poes Garden, Chennai', postcode: '600086', country: 'India' },
  "Stella Mary's College of Engineering": { city: 'Kanyakumari, Tamil Nadu, India', address: 'Aruthenganvilai, Azhikal Post, Kanyakumari', postcode: '629202', country: 'India' },
  'Amrita Vishwa Vidyapeetham': { city: 'Coimbatore, Tamil Nadu, India', address: 'Amritanagar, Ettimadai, Coimbatore', postcode: '641112', country: 'India' },
  'Atal Bihari Vajpayee Vishwavidyalaya': { city: 'Bilaspur, Chhattisgarh, India', address: 'Old High Court Building, Bilaspur', postcode: '495001', country: 'India' },
  'Università di Roma La Sapienza': { city: 'Rome, Italy', address: 'Piazzale Aldo Moro, 5', postcode: '00185', country: 'Italy' },
  'Politecnico di Milano': { city: 'Milan, Italy', address: 'Piazza Leonardo da Vinci, 32', postcode: '20133', country: 'Italy' },
  'Università di Padova': { city: 'Padova, Italy', address: 'Via 8 Febbraio, 2', postcode: '35122', country: 'Italy' },
  'Università di Firenze': { city: 'Florence, Italy', address: 'Piazza di San Marco, 4', postcode: '50121', country: 'Italy' },
  'Università di Napoli Federico II': { city: 'Naples, Italy', address: 'Corso Umberto I, 40', postcode: '80138', country: 'Italy' },
  'University and cultural institutions': { city: 'Xinfeng Township, Hsinchu County', address: 'No. 1, Sec. 1, Xinxing Rd., Xinfeng Township, Hsinchu County', postcode: '304', country: 'Taiwan' },
  'University of Kang Ning': { city: 'Tainan, Taiwan', address: 'No. 188, Sec. 5, Anzhong Rd., Annan Dist., Tainan City', postcode: '709', country: 'Taiwan' },
  'University of Taipei': { city: 'Taipei, Taiwan', address: 'No. 1, Aiguo W. Rd., Zhongzheng Dist., Taipei City', postcode: '10048', country: 'Taiwan' },
  'University of the People': { city: 'Online', address: '595 E. Colorado Blvd., Suite 623, Pasadena, CA', postcode: '91101', country: 'Taiwan' },
  'Asia University Taiwan': { city: 'Taichung, Taiwan', address: 'No. 500, Lioufeng Rd., Wufeng Dist., Taichung City', postcode: '41354', country: 'Taiwan' },
  'Asia University (Taiwan) - FPT University (Vietnam)': { city: 'Taichung, Taiwan', address: 'No. 500, Lioufeng Rd., Wufeng Dist., Taichung City', postcode: '41354', country: 'Taiwan' },
  'Asia University Alliance With FTP': { city: 'Taichung, Taiwan', address: 'No. 500, Lioufeng Rd., Wufeng Dist., Taichung City', postcode: '41354', country: 'Taiwan' },
  'Toko University': { city: 'Puzi, Taiwan', address: 'No. 51, Sec. 2, Xuefu Rd., Puzi City, Chiayi County', postcode: '61363', country: 'Taiwan' },
  'CTBC University of Technology': { city: 'Tainan, Taiwan', address: 'No. 49, Zhengda Rd., Xinshi Dist., Tainan City', postcode: '74448', country: 'Taiwan' },
  'Instituto HM': { city: 'Móstoles, Spain', address: 'Avenida de Carlos V, 70, Móstoles, Madrid', postcode: '28938', country: 'Spain' },
  'Instituto Biophysics Institute': { city: 'Leioa, Spain', address: 'Science Park of the UPV/EHU, Barrio Sarriena s/n, Leioa', postcode: '48940', country: 'Spain' },
  'Instituto Cefa': { city: 'Albacete, Spain', address: 'Calle Virrey Morcillo, 1, Albacete', postcode: '02005', country: 'Spain' },
  'Instituto Cots': { city: 'Alicante/Alacant, Spain', address: 'Calle Restaurador Vicente Castelló, 4, Alicante', postcode: '03001', country: 'Spain' },
  'Instituto de PeraladaPERALADA Institute': { city: 'Girona, Spain', address: 'Camí de la Garriga, 4, Peralada, Girona', postcode: '17491', country: 'Spain' },
  'Instituto RTVE.': { city: 'Madrid, Spain', address: 'Carretera de la Dehesa de la Villa, 14, Madrid', postcode: '28040', country: 'Spain' },
  'Instituto IESO': { city: 'Madrid, Spain', address: 'Calle de Caleruega, 102-104, Madrid', postcode: '28033', country: 'Spain' },
  'Instituto Tiana': { city: 'Tiana, Spain', address: 'Avinguda Eduard Fontserè, s/n, Tiana, Barcelona', postcode: '08391', country: 'Spain' },
  'Instituto barrutialde': { city: 'Barrutia, Spain', address: 'Barrutia Auzoa, 7, Arratzu, Bizkaia', postcode: '48383', country: 'Spain' },
  'Instituto Zabalburu': { city: 'Bilbo, Spain', address: 'Calle Esperanza, 12, Bilbao, Bizkaia', postcode: '48005', country: 'Spain' },
  'BRITO Instituto': { city: 'València, Spain', address: 'Plaza del Ayuntamiento, 18, 6ª Planta, València', postcode: '46002', country: 'Spain' },
  'Instituto INTER': { city: 'Valencia, Spain', address: 'Calle Doctor Gil y Morte, 17, Valencia', postcode: '46007', country: 'Spain' },
  'Vic Institute': { city: 'Vic, Spain', address: 'C/ Dr. Fleming, 1, Vic, Barcelona', postcode: '08500', country: 'Spain' },
  'UNIE Universidad': { city: 'Madrid, Spain', address: 'Calle de Arapiles, 14, Madrid', postcode: '28015', country: 'Spain' },
  'Universidad de León': { city: 'León, Spain', address: 'Av. de la Facultad, 25, León', postcode: '24004', country: 'Spain' },
  'Universidade Vigo': { city: 'Vigo, Spain', address: 'Campus Universitario Lagoas-Marcosende, Vigo', postcode: '36310', country: 'Spain' },
  'Universidad de Jaén': { city: 'Jaén, Spain', address: 'Campus Las Lagunillas s/n, Jaén', postcode: '23071', country: 'Spain' },
  'Universidad Nebrija': { city: 'Hoyo de Manzanares, Madrid, Spain', address: 'Calle de Santa Cruz de Marcenado, 27, Madrid', postcode: '28015', country: 'Spain' },
  'Universidad Europea': { city: 'Alcobendas, Spain', address: 'Avenida Fernando Alonso, 8, Alcobendas, Madrid', postcode: '28108', country: 'Spain' },
  'Universidad de Cadiz': { city: 'Cádiz, Spain', address: 'Calle Ancha, 16, Cádiz', postcode: '11001', country: 'Spain' },
  'Universidad Popular': { city: 'Calasparra, Spain', address: 'Calle Mayor, 28, Calasparra, Murcia', postcode: '30420', country: 'Spain' },
  'Centro Fpe Centro Cívico': { city: 'El Viso del Alcor, Sevilla, Spain', address: 'Av. Blas Infante, s/n, El Viso del Alcor, Sevilla', postcode: '41520', country: 'Spain' },
  'Centro': { city: 'Santiago de Calatrava, Jaén, Spain', address: 'Calle Jaén, 35, Santiago de Calatrava, Jaén', postcode: '23612', country: 'Spain' },
  'Centro Fpe Centro De Formación': { city: 'Badolatosa, Sevilla, Spain', address: 'Av. de Cuba, s/n, Badolatosa, Sevilla', postcode: '41570', country: 'Spain' },
  'Centro Fpe Centro De Comercio': { city: 'Herrera, Sevilla, Spain', address: 'Calle Muñoz Óliver, 26, Herrera, Sevilla', postcode: '41567', country: 'Spain' },
  'Centro Fpe Centro Unico': { city: 'Los Palacios y Villafranca, Sevilla, Spain', address: 'Calle Joaquín Romero Murube, 19, Los Palacios y Villafranca, Sevilla', postcode: '41720', country: 'Spain' },
  'Centro Fpo Centro De Empresas': { city: 'Castilleja del Campo, Sevilla, Spain', address: 'Calle Antonio Machado, 1, Castilleja del Campo, Sevilla', postcode: '41810', country: 'Spain' },
  'Centro Fpe Centro De Empresas': { city: 'Casariche, Sevilla, Spain', address: 'Av. de la Libertad, 78, Casariche, Sevilla', postcode: '41580', country: 'Spain' },
  'Centro Fpe Centro Ime Sevilla': { city: 'Sevilla, Spain', address: 'Calle Doña María Coronel, 6, Sevilla', postcode: '41003', country: 'Spain' },
  'Centro de FP': { city: 'Sevilla, Spain', address: 'Calle Dr. Laffón Soto, s/n, Sevilla', postcode: '41007', country: 'Spain' },
  'Centro Ceas': { city: 'Lorca, Murcia, Spain', address: 'Calle San Fernando, 10, Lorca, Murcia', postcode: '30800', country: 'Spain' },
  'Centro Fpo': { city: 'Salteras, Sevilla, Spain', address: 'Ctra. Camas-Albaida del Aljarafe, s/n, Salteras, Sevilla', postcode: '41909', country: 'Spain' },
  'Centro De Dia (Cehegín)': { city: 'Cehegín, Murcia, Spain', address: 'Calle San Agustín, 20, Cehegín, Murcia', postcode: '30430', country: 'Spain' },
  'Centro De Dia (Alicante)': { city: 'Orihuela, Alicante, Spain', address: 'Calle Miguel Hernández, s/n, Orihuela, Alicante', postcode: '03300', country: 'Spain' },
  'Centro De Día': { city: 'Jabalquinto, Jaén, Spain', address: 'Calle La Carrera, s/n, Jabalquinto, Jaén', postcode: '23712', country: 'Spain' },
  'CentrosD2': { city: 'Melilla, Spain', address: 'Calle Explorador Badía, 14, Melilla', postcode: '52002', country: 'Spain' },
  'Centro Fpe Centro De Belleza Carmen': { city: 'Pilas, Sevilla, Spain', address: 'Calle Antonio Becerril, 54, Pilas, Sevilla', postcode: '41840', country: 'Spain' },
  'Centro Fpe Centro De Formación Aguadulce': { city: 'Aguadulce, Sevilla, Spain', address: 'Calle Juan Ramón Jiménez, 34, Aguadulce, Sevilla', postcode: '41550', country: 'Spain' },
  'Centro Fpe Arenal Centro De Foramción': { city: 'Sevilla, Spain', address: 'Calle Federico Sánchez Bedoya, 14, Sevilla', postcode: '41001', country: 'Spain' },
  'Centro Fpe Centro De Formación Móstoles': { city: 'Alcalá de Guadaíra, Sevilla, Spain', address: 'Calle Silos, 1, Alcalá de Guadaíra, Sevilla', postcode: '41500', country: 'Spain' },
  'Centro Fpe Centro Cívico Los Silos': { city: 'La Rinconada, Sevilla, Spain', address: 'Calle Manuel de Rodas, s/n, La Rinconada, Sevilla', postcode: '41309', country: 'Spain' },
  'Colegio CEI': { city: 'Murcia, Spain', address: 'Paseo Alcalde Gaspar de la Peña, 5, Murcia', postcode: '30004', country: 'Spain' },
  'Colegio Exa': { city: 'Talavera de la Reina, Toledo, Spain', address: 'Calle Cañada de la Sierra, 65, Talavera de la Reina, Toledo', postcode: '45600', country: 'Spain' },
  'Colegio SIL': { city: 'Barcelona, Spain', address: 'Avinguda del Tibidabo, 28, Barcelona', postcode: '08022', country: 'Spain' },
  'Colegio Jara': { city: 'Valdemorillo, Madrid, Spain', address: 'Carretera Robledo de Chavela, s/n, Valdemorillo, Madrid', postcode: '28210', country: 'Spain' },
  'Colegio JABY': { city: 'Torrejón de Ardoz, Madrid, Spain', address: 'Calle del Cristo, 24, Torrejón de Ardoz, Madrid', postcode: '28850', country: 'Spain' }
};

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const COURSES = [
  'Bachelor of Computer Science',
  'Bachelor of Medicine',
  'Bachelor of Engineering',
  'Bachelor of Business Administration',
  'Bachelor of Arts in Economics',
  'Bachelor of Science in Nursing',
  'Bachelor of Laws (LLB)',
  'Bachelor of Pharmacy',
  'Bachelor of Architecture',
  'Bachelor of Education'
];

const getRandomElement = <T>(arr: T[]): T => arr[Math.floor(cryptoRandom() * arr.length)];

const getRandomPhoneNumber = (country: Country): string => {
  if (country === 'Kenya') {
    const number = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return `+254 7${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}`;
  } else if (country === 'Germany') {
    const number = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return `+49 15${Math.floor(Math.random() * 9)} ${number.slice(0, 4)} ${number.slice(4)}`;
  } else if (country === 'Australia') {
    const number = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return `+61 4${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}`;
  } else if (country === 'USA') {
    const areaCode = Math.floor(Math.random() * 800) + 200;
    const prefix = Math.floor(Math.random() * 800) + 200;
    const line = Math.floor(Math.random() * 9000) + 1000;
    return `+1 (${areaCode}) ${prefix}-${line}`;
  } else if (country === 'Canada') {
    const areaCode = [403, 587, 825, 780, 418, 581, 450, 579, 514, 438, 819, 873].sort(() => Math.random() - 0.5)[0];
    const prefix = Math.floor(Math.random() * 800) + 200;
    const line = Math.floor(Math.random() * 9000) + 1000;
    return `+1 (${areaCode}) ${prefix}-${line}`;
  } else if (country === 'India') {
    const prefix = [7, 8, 9].sort(() => Math.random() - 0.5)[0];
    const rest = Math.floor(Math.random() * 1000000000).toString().padStart(9, '0');
    return `+91 ${prefix}${rest.slice(0, 4)} ${rest.slice(4)}`;
  } else if (country === 'France') {
    const number = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return `+33 6 ${number.slice(0, 2)} ${number.slice(2, 4)} ${number.slice(4, 6)} ${number.slice(6)}`;
  } else if (country === 'Italy') {
    const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
    return `+39 3${Math.floor(Math.random() * 9)}${Math.floor(Math.random() * 9)} ${number.slice(0, 3)} ${number.slice(3)}`;
  } else if (country === 'Ireland') {
    const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
    return `+353 8${Math.floor(Math.random() * 9)} ${number.slice(0, 3)} ${number.slice(3)}`;
  } else if (country === 'Austria') {
    const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
    return `+43 6${Math.floor(Math.random() * 9)}0 ${number.slice(0, 3)} ${number.slice(3)}`;
  } else if (country === 'Malaysia') {
    const prefix = ['12', '13', '14', '16', '17', '18', '19'].sort(() => Math.random() - 0.5)[0];
    const rest1 = Math.floor(Math.random() * 900) + 100;
    const rest2 = Math.floor(Math.random() * 9000) + 1000;
    return `+60 ${prefix}-${rest1} ${rest2}`;
  } else if (country === 'Bangladesh') {
    const number = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return `+880 17${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}`;
  } else if (country === 'Taiwan') {
    const number = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return `+886 9${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}`;
  } else if (country === 'Spain') {
    const number = Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
    return `+34 6${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}`;
  }
  const number = Math.floor(Math.random() * 1000000000).toString().padStart(9, '0');
  return `+44 7${number.slice(0, 3)} ${number.slice(3, 6)} ${number.slice(6)}`;
};

const getRandomId = (university: string): string => {
  const year = "26"; 
  const randomNum = Math.floor(Math.random() * 9000) + 1000;
  if (university.includes('Kenya Medical Training College')) return `KMTC/KKM/20${year}/${randomNum}`;
  if (university === 'Alliance High School') return `AHS-KE-${year}-${randomNum}`;
  if (university === 'Maseno University') return `MSU-KE-${year}-${randomNum}`;
  if (university.includes('Masinde Muliro')) return `MMUST/20${year}/${randomNum}`;
  if (university === 'Salem Community School') return `SCS-DE-${year}-${randomNum}`;
  if (university === 'Shepherd School') return `SS-DE-${year}-${randomNum}`;
  if (university === 'Fichteschule') return `FS-DE-${year}-${randomNum}`;
  if (university === 'JurGrad gGmbH') return `JG-DE-${year}-${randomNum}`;
  if (university === 'oeoemrang-Skuul') return `OS-DE-${year}-${randomNum}`;
  if (university === 'Fritz-Henßler-Berufskolleg') return `FHB-DE-${year}-${randomNum}`;
  if (university === 'Luise-Henriette-Gymnasium') return `LHG-DE-${year}-${randomNum}`;
  if (university === 'Städtisches Gymnasium Hennef') return `SGH-DE-${year}-${randomNum}`;
  if (university === 'MeisterCampus') return `MC-DE-${year}-${randomNum}`;
  if (university === 'Meine Fernakademie') return `MFA-DE-${year}-${randomNum}`;
  if (university === 'Jade College') return `JC-DE-${year}-${randomNum}`;
  if (university === 'Hansa College') return `HC-DE-${year}-${randomNum}`;
  if (university === 'Driland College') return `DC-DE-${year}-${randomNum}`;
  if (university === 'Cusanos College') return `CC-DE-${year}-${randomNum}`;
  if (university === 'Explorer Community') return `EC-DE-${year}-${randomNum}`;
  if (university === 'NBS School Community') return `NBS-DE-${year}-${randomNum}`;
  if (university === 'Mali Community School') return `MCS-DE-${year}-${randomNum}`;
  if (university === 'Community College Haar') return `CCH-DE-${year}-${randomNum}`;
  if (university === 'Cornerstone Community') return `CC-AU-${year}-${randomNum}`;
  if (university.toLowerCase().includes('cranbourne')) return `CESC-AU-${year}-${randomNum}`;
  if (university === 'Bond University') return `BU-AU-${year}-${randomNum}`;
  if (university === 'University of Tasmania') return `${Math.floor(200000 + Math.random() * 799999)}`;
  if (university === 'Curtin University') return `176${Math.floor(10000 + Math.random() * 89999)}`;
  if (university === 'Brunel University London') return `204${Math.floor(1000 + Math.random() * 8999)}`;
  if (university === 'Durham University') return `000${Math.floor(200000 + Math.random() * 799999)}`;
  if (university === 'Coe College') return `0${Math.floor(100000 + Math.random() * 899999)}`;
  if (university === 'Elizabeth Seton High School') return `23${Math.floor(100 + Math.random() * 899)}`;
  if (university === 'Houston Christian University') return `H013${Math.floor(10000 + Math.random() * 89999)}`;
  if (university === 'Newport State University') return `26-1-0${Math.floor(10000 + Math.random() * 89999)}`;
  if (university === 'University of Glasgow') return `2001${Math.floor(1000 + Math.random() * 8999)}`;
  if (university === 'William Penn High School') return `012-${Math.floor(1000 + Math.random() * 8999)}`;
  if (university === 'Stanford University') return `058${Math.floor(10000 + Math.random() * 89999)}`;
  if (university === 'Harvard University') return `9078${Math.floor(1000 + Math.random() * 8999)} 0`;
  if (university === 'Brigham Young University') return `879${Math.floor(100000 + Math.random() * 899999)} 01`;
  if (university === 'Utah State University') return `A014${Math.floor(10000 + Math.random() * 89999)}`;
  if (university === 'Hobart and William Smith Colleges') return `1019${Math.floor(1000 + Math.random() * 8999)}`;
  if (university === 'University of Canberra') return `UC-AU-${year}-${randomNum}`;
  if (university === 'University of murdoch') return `MU-AU-${year}-${randomNum}`;
  if (university === 'University of Wollongong') return `UOW-AU-${year}-${randomNum}`;
  if (university === 'Mini Bambini Early Learning Centre') return `MBELC-AU-${year}-${randomNum}`;
  if (university === 'Northfield University') return `NU-${year}-${randomNum}`;
  if (university === 'Cole Co. R-I Middle') return `CCR-US-${year}-${randomNum}`;
  if (university === 'Commack Middle School') return `CMS-US-${year}-${randomNum}`;
  if (university === 'Cohagen School') return `CS-US-${year}-${randomNum}`;
  if (university === 'Coalfield School') return `CFS-US-${year}-${randomNum}`;
  if (university === 'Mona School') return `MS-US-${year}-${randomNum}`;
  if (university === 'Deary School') return `DS-US-${year}-${randomNum}`;
  if (university === 'Park University') return `PU-US-${year}-${randomNum}`;
  if (university.toLowerCase().includes('texas')) return `9008${Math.floor(100000 + Math.random() * 900000)}`;
  if (university === 'Hudson County Community College') return `HCCC-US-${year}-${randomNum}`;
  if (university.toLowerCase().includes('eastbridge')) return `2026 ${String(Math.floor(Math.random() * 9000) + 1000).padStart(4, '0')}`;
  if (university === 'Mercer County Community College' || university.toLowerCase().includes('mercer')) return `MCCC-US-${year}-${randomNum}`;
  if (university === 'University of Houston') return `UH-US-${year}-${randomNum}`;
  if (university === 'University of Guam') return `UOG-US-${year}-${randomNum}`;
  if (university === 'Lee University') return `LU-US-${year}-${randomNum}`;
  if (university.toLowerCase().includes('air') && (university.toLowerCase().includes('univ') || university.toLowerCase().includes('us'))) return `AU-US-${year}-${randomNum}`;
  if (university === 'Ross University') return `RU-US-${year}-${randomNum}`;
  if (university === 'ADEN University') return `ADEN-US-${year}-${randomNum}`;
  if (university === 'Duke University') return `DU-US-${year}-${randomNum}`;
  if (university === 'University City') return `UC-US-${year}-${randomNum}`;
  if (university === 'Med College') return `MED-US-${year}-${randomNum}`;
  if (university === 'PEA College') return `PEA-US-${year}-${randomNum}`;
  if (university === 'Erie Community College') return `ECC-US-${year}-${randomNum}`;
  if (university === 'Pitt Community College') return `PCC-NC-${year}-${randomNum}`;
  if (university === 'Yuba Community College') return `YCC-US-${year}-${randomNum}`;
  if (university === 'Polk Community College') return `POLK-US-${year}-${randomNum}`;
  if (university === 'Pima Community College') return `PIMA-US-${year}-${randomNum}`;
  if (university === 'Community Day (Sanger)') return `CDS-CA-${year}-${randomNum}`;
  if (university === 'Community Day (South San Francisco)') return `CDSSF-CA-${year}-${randomNum}`;
  if (university === 'Community Day (Benicia)') return `CDB-CA-${year}-${randomNum}`;
  if (university === 'Community Day (Sunnyvale)') return `CDSV-CA-${year}-${randomNum}`;
  if (university === 'Community High') return `CH-MO-${year}-${randomNum}`;
  if (university === 'Eureka Community') return `ECS-CA-${year}-${randomNum}`;
  if (university === 'Community School') return `CSB-OR-${year}-${randomNum}`;
  if (university === 'Community Academy') return `CA-MA-${year}-${randomNum}`;
  if (university === "Marin's Community") return `MCS-CA-${year}-${randomNum}`;
  if (university === "St. Philip's College - Alamo Colleges") return `SPC-TX-${year}-${randomNum}`;
  if (university === 'CAMS (Carson)') return `CAMS-CA-${year}-${randomNum}`;
  if (university === 'CAMS (Canandaigua)') return `CAMS-NY-${year}-${randomNum}`;
  if (university === 'CAMHS') return `CAMHS-IL-${year}-${randomNum}`;
  if (university === 'Camp Avery Park Camp') return `CAPC-MO-${year}-${randomNum}`;
  if (university === 'Campbell H S') return `CHS-TX-${year}-${randomNum}`;
  if (university === 'Camel') return `CAMEL-CT-${year}-${randomNum}`;
  if (university === 'Tannersville Campus-Main Campus') return `TCMC-PA-${year}-${randomNum}`;
  if (university === 'CAM the Ram') return `CAM-CO-${year}-${randomNum}`;
  if (university === 'MANC') return `MANC-KS-${year}-${randomNum}`;
  if (university === 'Manhattan Institute of Management') return `MIM-NY-${year}-${randomNum}`;
  if (university === 'Carbondale Comm H S') return `CCHS-IL-${year}-${randomNum}`;
  if (university === 'County Community') return `CCS-CA-${year}-${randomNum}`;
  if (university === 'Salinas Community') return `SCS-CA-${year}-${randomNum}`;
  if (university === 'Commodores') return `FHS-PA-${year}-${randomNum}`;
  if (university === 'Global Community Hs') return `GCHS-NV-${year}-${randomNum}`;
  if (university === 'Commandos') return `JMM-IL-${year}-${randomNum}`;
  if (university === 'Commodore') return `BHS-NY-${year}-${randomNum}`;
  if (university === 'Gateway Community Day') return `GCD-CA-${year}-${randomNum}`;
  if (university === 'Mission Community Day') return `MCD-CA-${year}-${randomNum}`;
  if (university === 'Hamilton Community Day') return `HCD-CA-${year}-${randomNum}`;
  if (university === 'Westdale Secondary School' || university.toLowerCase().includes('westdale')) return `WSS-CA-${year}-${randomNum}`;
  if (university === 'Brandon University') return `BU-CA-${year}-${randomNum}`;
  if (university === 'York University') return `YU-CA-${year}-${randomNum}`;
  if (university === 'Assumption University') return `AU-CA-${year}-${randomNum}`;
  if (university === 'McMaster University') return `MU-CA-${year}-${randomNum}`;
  if (university === 'Huntington University') return `HU-CA-${year}-${randomNum}`;
  if (university === 'DelMar College') return `DMC-CA-${year}-${randomNum}`;
  if (university === 'Cargair, St-Hubert') return `CSH-CA-${year}-${randomNum}`;
  if (university === 'Kikino School') return `KS-CA-${year}-${randomNum}`;
  if (university === 'Cegep Limoilou') return `CL-CA-${year}-${randomNum}`;
  if (university === 'Dental Dynamic Institute') return `DDI-CA-${year}-${randomNum}`;
  if (university === 'Kikkawa College') return `KC-CA-${year}-${randomNum}`;
  if (university === 'Kootenay Columbia College') return `KCC-CA-${year}-${randomNum}`;
  if (university === 'Cegep Gerald-Godin') return `CGG-CA-${year}-${randomNum}`;
  if (university === 'École Mathieu-Martin') return `EMM-CA-${year}-${randomNum}`;
  if (university === 'Ottawa School of Art') return `OSA-CA-${year}-${randomNum}`;
  if (university.toLowerCase() === 'victoria school of the arts') return `VSA-CA-${year}-${randomNum}`;
  if (university === 'Etobicoke School of the Arts') return `ESA-CA-${year}-${randomNum}`;
  if (university === 'Ace Community College') return `ACC-CA-${year}-${randomNum}`;
  if (university === 'York Community College') return `YCC-CA-${year}-${randomNum}`;
  if (university === 'Delta Community College') return `DCC-CA-${year}-${randomNum}`;
  if (university === 'Vancouver Community College') return `VCC-CA-${year}-${randomNum}`;
  if (university === 'Northwest Community College') return `NWCC-CA-${year}-${randomNum}`;
  if (university === 'Degloor College Degloor') return `DCD-IN-${year}-${randomNum}`;
  if (university === 'FEEDS College') return `FC-IN-${year}-${randomNum}`;
  if (university === 'Tihu College') return `TC-IN-${year}-${randomNum}`;
  if (university === 'Tikrikilla College') return `TKC-IN-${year}-${randomNum}`;
  if (university === 'DIET Dibrugarh') return `DIET-IN-${year}-${randomNum}`;
  if (university === 'Dibru College') return `DC-IN-${year}-${randomNum}`;
  if (university === 'Lycée Delamare-Deboutteville') return `LDD-FR-${year}-${randomNum}`;
  if (university === 'Terre & Feu') return `TF-FR-${year}-${randomNum}`;
  if (university === 'Hiloza') return `HLZ-FR-${year}-${randomNum}`;
  if (university === 'Ecole Kienz') return `EK-FR-${year}-${randomNum}`;
  if (university === 'MFR Vernines') return `MFR-FR-${year}-${randomNum}`;
  if (university === 'Next Advance') return `NA-FR-${year}-${randomNum}`;
  if (university === 'School of Arts and Technology') return `SAT-FR-${year}-${randomNum}`;
  if (university === 'School of Art of Lorraine') return `ESAL-FR-${year}-${randomNum}`;
  if (university === 'College Le college autrement') return `LCA-FR-${year}-${randomNum}`;
  if (university === 'SAAN College') return `SAAN-FR-${year}-${randomNum}`;
  if (university === 'Wani College') return `WANI-FR-${year}-${randomNum}`;
  if (university === 'Plum College') return `PLUM-FR-${year}-${randomNum}`;
  if (university === 'Yate College') return `YATE-FR-${year}-${randomNum}`;
  if (university === 'Titan College') return `TITAN-FR-${year}-${randomNum}`;
  if (university === 'Bebel College') return `BEBEL-FR-${year}-${randomNum}`;
  if (university === 'Collège Titan') return `CTITAN-FR-${year}-${randomNum}`;
  if (university === 'Paris School of Business') return `PSB-FR-${year}-${randomNum}`;
  if (university === 'EKLYA School of Business') return `EKLYA-FR-${year}-${randomNum}`;
  if (university === 'National School of Business') return `NSB-FR-${year}-${randomNum}`;
  if (university === 'IGENSIA School of Business') return `IGENSIA-FR-${year}-${randomNum}`;
  if (university === 'Rennes School of Business') return `RSB-FR-${year}-${randomNum}`;
  if (university === 'School of La Monne') return `SLM-FR-${year}-${randomNum}`;
  if (university === 'School Of La Fraternité') return `SLF-FR-${year}-${randomNum}`;
  if (university === 'University of Law') return `UOL-FR-${year}-${randomNum}`;
  if (university === 'Lycée UFA') return `UFA-FR-${year}-${randomNum}`;
  if (university === 'Lycée du Barp') return `LDB-FR-${year}-${randomNum}`;
  if (university === 'Lycée Sévigné (Compiègne)') return `LSC-FR-${year}-${randomNum}`;
  if (university === 'Lycée Marianne') return `LM-FR-${year}-${randomNum}`;
  if (university === 'Lycée Sévigné (Saint-Étienne)') return `LSE-FR-${year}-${randomNum}`;
  if (university === 'Lycée Thionville') return `LT-FR-${year}-${randomNum}`;
  if (university === 'Lycée Freyssinet') return `LF-FR-${year}-${randomNum}`;
  if (university === 'Lycée Lamartine') return `LL-FR-${year}-${randomNum}`;
  if (university === 'Lycee Sasserno') return `LS-FR-${year}-${randomNum}`;
  if (university === 'Institute F2i') return `F2I-FR-${year}-${randomNum}`;
  if (university === 'Institut nemo') return `NEMO-FR-${year}-${randomNum}`;
  if (university === 'Kiwi institute') return `KIWI-FR-${year}-${randomNum}`;
  if (university === 'Institut Monge') return `IM-FR-${year}-${randomNum}`;
  if (university === 'filea institut') return `FILEA-FR-${year}-${randomNum}`;
  if (university === 'Institute of IADE') return `IADE-FR-${year}-${randomNum}`;
  if (university === 'Cannes Université') return `CU-FR-${year}-${randomNum}`;
  if (university === 'HESAM University') return `HESAM-FR-${year}-${randomNum}`;
  if (university === 'Data University') return `DATA-FR-${year}-${randomNum}`;
  if (university === 'École 89') return `E89-FR-${year}-${randomNum}`;
  if (university === 'École Axe Sud') return `AXESUD-FR-${year}-${randomNum}`;
  if (university === 'École Hourdé') return `EH-FR-${year}-${randomNum}`;
  if (university === 'École Jaelys') return `EJ-FR-${year}-${randomNum}`;
  if (university === 'Ecole CATC') return `CATC-FR-${year}-${randomNum}`;
  if (university === 'Ecole GARTI') return `GARTI-FR-${year}-${randomNum}`;
  if (university === 'Ecole elementaire privee Ecole du Luat') return `LUAT-FR-${year}-${randomNum}`;
  if (university === 'Ecole Monteleger') return `EM-FR-${year}-${randomNum}`;
  if (university === 'Vsm Cfa') return `VSM-FR-${year}-${randomNum}`;
  if (university === 'CFAAH') return `CFAAH-FR-${year}-${randomNum}`;
  if (university === 'Cfa Albi') return `CFAA-FR-${year}-${randomNum}`;
  if (university === 'CFA SDMI') return `SDMI-FR-${year}-${randomNum}`;
  if (university === 'Greta CFA') return `GRETA-FR-${year}-${randomNum}`;
  if (university === 'CFA CEFPF') return `CEFPF-FR-${year}-${randomNum}`;
  if (university === 'CFA Afipe') return `AFIPE-FR-${year}-${randomNum}`;
  if (university === 'Cfa Alterline') return `ALT-FR-${year}-${randomNum}`;
  if (university === 'Farmacia Bologna Unibo') return `FBU-IT-${year}-${randomNum}`;
  if (university === 'LICEO MINGHETTI Bologna') return `LMB-IT-${year}-${randomNum}`;
  if (university === 'Università di Bologna') return `UNIBO-IT-${year}-${randomNum}`;
  if (university === 'Accademia Belle Arti Bologna') return `ABAB-IT-${year}-${randomNum}`;
  if (university === 'University of Bologna - Unibo') return `UNIBO-IT-${year}-${randomNum}`;
  if (university === 'Arden University') return `ARD-UK-${year}-${randomNum}`;
  if (university === 'Leith School of Art') return `LSA-UK-${year}-${randomNum}`;
  if (university === 'Rydon Community College') return `RCC-UK-${year}-${randomNum}`;
  if (university === 'SSG College') return `SSG-UK-${year}-${randomNum}`;
  if (university === 'MDA College') return `MDA-UK-${year}-${randomNum}`;
  if (university === 'ROC College') return `ROC-UK-${year}-${randomNum}`;
  if (university === 'Tend Training Ltd') return `TEND-UK-${year}-${randomNum}`;
  if (university === 'Tenax Schools Trust') return `TST-UK-${year}-${randomNum}`;
  if (university === 'Tennis Avenue School') return `TAS-UK-${year}-${randomNum}`;
  if (university === 'Instep UK') return `INS-UK-${year}-${randomNum}`;
  if (university === 'CFA Institute') return `CFA-UK-${year}-${randomNum}`;
  if (university === 'InspireU') return `INSP-UK-${year}-${randomNum}`;
  if (university === 'Star Institute') return `STAR-UK-${year}-${randomNum}`;
  if (university === 'SANS Institute UK') return `SANS-UK-${year}-${randomNum}`;
  if (university === 'The SMAE Institute') return `SMAE-UK-${year}-${randomNum}`;
  if (university === 'Caramel Rock') return `CRK-UK-${year}-${randomNum}`;
  if (university === 'Rochdale Training') return `RTR-UK-${year}-${randomNum}`;
  if (university === 'Rock Hall School') return `RHS-UK-${year}-${randomNum}`;
  if (university === 'Roch C.P. School') return `RCP-UK-${year}-${randomNum}`;
  if (university === 'Mayfield College, Paignton') return `MCP-UK-${year}-${randomNum}`;
  if (university === 'Red Moor School') return `RMS-UK-${year}-${randomNum}`;
  if (university === 'Roehampton Hospital School') return `ROH-UK-${year}-${randomNum}`;
  if (university === 'FE Business Limited') return `FEB-UK-${year}-${randomNum}`;
  if (university === 'Kent Business College') return `KBC-UK-${year}-${randomNum}`;
  if (university === 'Reed Business School') return `RBS-UK-${year}-${randomNum}`;
  if (university === 'Glas Business Solutions') return `GBS-UK-${year}-${randomNum}`;
  if (university === 'CIPS Business Training') return `CIPS-UK-${year}-${randomNum}`;
  if (university === 'Online Business School') return `OBS-UK-${year}-${randomNum}`;
  if (university === 'Liverpool Business College') return `LBC-UK-${year}-${randomNum}`;
  if (university === 'University of Limerick') return `UL-IE-${year}-${randomNum}`;
  if (university === 'University of Galway') return `UOG-IE-${year}-${randomNum}`;
  if (university === 'National University of Ireland') return `NUI-IE-${year}-${randomNum}`;
  if (university === 'Trinity University') return `TU-IE-${year}-${randomNum}`;
  if (university === 'Deutsche Pop Wien') return `DPW-AT-${year}-${randomNum}`;
  if (university === 'Borg Murau') return `BM-AT-${year}-${randomNum}`;
  if (university === 'BRG-Viktring') return `BRGV-AT-${year}-${randomNum}`;
  if (university === 'University of Innsbruck') return `UII-AT-${year}-${randomNum}`;
  if (university === 'University of Vienna') return `UNIVIE-AT-${year}-${randomNum}`;
  if (university === 'University of Leoben') return `MUL-AT-${year}-${randomNum}`;
  if (university === 'University of Klagenfurt') return `AAU-AT-${year}-${randomNum}`;
  if (university === 'Mila University') return `MILA-MY-${year}-${randomNum}`;
  if (university === 'University Of Wales') return `UW-MY-${year}-${randomNum}`;
  if (university === 'University of Malaya') return `UM-MY-${year}-${randomNum}`;
  if (university === 'Tanta university') return `TU-MY-${year}-${randomNum}`;
  if (university === 'Alexandria University') return `AU-MY-${year}-${randomNum}`;
  if (university === 'Sunway University') return `SUN-MY-${year}-${randomNum}`;
  if (university === 'BRAC University') return `1910${Math.floor(Math.random() * 9000) + 1000}`;
  if (university === 'University and cultural institutions') return `UCI-TW-${year}-${randomNum}`;
  if (university === 'University of Kang Ning') return `UKN-TW-${year}-${randomNum}`;
  if (university === 'University of Taipei') return `UT-TW-${year}-${randomNum}`;
  if (university === 'University of the People') return `UOP-${year}-${randomNum}`;
  if (university === 'Asia University Taiwan') return `AU-TW-${year}-${randomNum}`;
  if (university === 'Asia University (Taiwan) - FPT University (Vietnam)') return `AUFPT-TW-${year}-${randomNum}`;
  if (university === 'Asia University Alliance With FTP') return `AUA-TW-${year}-${randomNum}`;
  if (university === 'Toko University') return `TOKO-TW-${year}-${randomNum}`;
  if (university === 'CTBC University of Technology') return `CTBC-TW-${year}-${randomNum}`;
  if (university === 'Instituto HM') return `IHM-ES-${year}-${randomNum}`;
  if (university === 'Instituto Biophysics Institute') return `IBF-ES-${year}-${randomNum}`;
  if (university === 'Instituto Cefa') return `CEFA-ES-${year}-${randomNum}`;
  if (university === 'Instituto Cots') return `COTS-ES-${year}-${randomNum}`;
  if (university === 'Instituto de PeraladaPERALADA Institute') return `IPER-ES-${year}-${randomNum}`;
  if (university === 'Instituto RTVE.') return `RTVE-ES-${year}-${randomNum}`;
  if (university === 'Instituto IESO') return `IESO-ES-${year}-${randomNum}`;
  if (university === 'Instituto Tiana') return `ITIA-ES-${year}-${randomNum}`;
  if (university === 'Instituto barrutialde') return `IBAR-ES-${year}-${randomNum}`;
  if (university === 'Instituto Zabalburu') return `IZAB-ES-${year}-${randomNum}`;
  if (university === 'BRITO Instituto') return `BRIT-ES-${year}-${randomNum}`;
  if (university === 'Instituto INTER') return `IINT-ES-${year}-${randomNum}`;
  if (university === 'Vic Institute') return `IVIC-ES-${year}-${randomNum}`;
  if (university === 'UNIE Universidad') return `UNIE-ES-${year}-${randomNum}`;
  if (university === 'Universidad de León') return `ULE-ES-${year}-${randomNum}`;
  if (university === 'Universidade Vigo') return `UVIGO-ES-${year}-${randomNum}`;
  if (university === 'Universidad de Jaén') return `UJA-ES-${year}-${randomNum}`;
  if (university === 'Universidad Nebrija') return `UNE-ES-${year}-${randomNum}`;
  if (university === 'Universidad Europea') return `UEM-ES-${year}-${randomNum}`;
  if (university === 'Universidad de Cadiz') return `UCA-ES-${year}-${randomNum}`;
  if (university === 'Universidad Popular') return `UPC-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro Cívico') return `CFCC-ES-${year}-${randomNum}`;
  if (university === 'Centro') return `CSC-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro De Formación') return `CFFB-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro De Comercio') return `CFCH-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro Unico') return `CFCU-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpo Centro De Empresas') return `CFEC-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro De Empresas') return `CFEM-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro Ime Sevilla') return `CIME-ES-${year}-${randomNum}`;
  if (university === 'Centro de FP') return `CFPS-ES-${year}-${randomNum}`;
  if (university === 'Centro Ceas') return `CEAS-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpo') return `CFPO-ES-${year}-${randomNum}`;
  if (university === 'Centro De Dia (Cehegín)') return `CDCE-ES-${year}-${randomNum}`;
  if (university === 'Centro De Dia (Alicante)') return `CDAL-ES-${year}-${randomNum}`;
  if (university === 'Centro De Día') return `CDJA-ES-${year}-${randomNum}`;
  if (university === 'CentrosD2') return `CD2M-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro De Belleza Carmen') return `CFBC-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro De Formación Aguadulce') return `CFFA-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Arenal Centro De Foramción') return `CFAR-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro De Formación Móstoles') return `CFFM-ES-${year}-${randomNum}`;
  if (university === 'Centro Fpe Centro Cívico Los Silos') return `CFLS-ES-${year}-${randomNum}`;
  if (university === 'Colegio CEI') return `CEI-ES-${year}-${randomNum}`;
  if (university === 'Colegio Exa') return `EXA-ES-${year}-${randomNum}`;
  if (university === 'Colegio SIL') return `SIL-ES-${year}-${randomNum}`;
  if (university === 'Colegio Jara') return `JARA-ES-${year}-${randomNum}`;
  if (university === 'Colegio JABY') return `JABY-ES-${year}-${randomNum}`;
  return `CEA-${year}-${randomNum}`;
};

export const getRandomValidUntilDate = (): string => {
  // Random date between 10/08/2027 and 30/09/2027
  const startMs = new Date(2027, 7, 10).getTime(); // 10 Aug 2027
  const endMs = new Date(2027, 8, 30).getTime();   // 30 Sep 2027
  const randomMs = startMs + Math.random() * (endMs - startMs);
  const randomDate = new Date(randomMs);
  
  const dd = String(randomDate.getDate()).padStart(2, '0');
  const mm = String(randomDate.getMonth() + 1).padStart(2, '0');
  const yyyy = randomDate.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

export const generateRandomStudentInfo = (
  fixedUniversity?: string,
  preferredGender?: 'male' | 'female'
): StudentInfo => {
  const university = fixedUniversity || getRandomElement(Object.keys(SCHOOL_ADDRESS_MAP));
  
  // Robust case-insensitive and alias matching for school address
  const uniClean = (university || '').trim().toLowerCase();
  let details = SCHOOL_ADDRESS_MAP[university];
  if (!details) {
    if (uniClean.includes('air') && (uniClean.includes('univ') || uniClean.includes('us'))) {
      details = SCHOOL_ADDRESS_MAP['Air University'];
    } else {
      const matchKey = Object.keys(SCHOOL_ADDRESS_MAP).find(k => k.toLowerCase() === uniClean);
      details = matchKey ? SCHOOL_ADDRESS_MAP[matchKey] : { city: 'London', address: 'High Street, London', postcode: 'SW1A 1AA', country: 'UK' };
    }
  }
  
  const countryType = details.country;
  const gender: 'male' | 'female' =
    uniClean === 'mayfield girls'
      ? 'female'
      : preferredGender || (cryptoRandom() > 0.5 ? 'male' : 'female');
  
  const lastNamePool = countryType === 'Kenya' ? KENYA_LAST_NAMES : countryType === 'Germany' ? GERMANY_LAST_NAMES : countryType === 'Australia' ? AUSTRALIA_LAST_NAMES : countryType === 'USA' ? US_LAST_NAMES : countryType === 'Canada' ? CANADA_LAST_NAMES : countryType === 'India' ? INDIA_LAST_NAMES : countryType === 'France' ? FRANCE_LAST_NAMES : countryType === 'Italy' ? ITALY_LAST_NAMES : countryType === 'Ireland' ? IRELAND_LAST_NAMES : countryType === 'Austria' ? AUSTRIA_LAST_NAMES : countryType === 'Malaysia' ? MALAYSIA_LAST_NAMES : countryType === 'Bangladesh' ? BANGLADESH_LAST_NAMES : countryType === 'Taiwan' ? TAIWAN_LAST_NAMES : countryType === 'Spain' ? SPAIN_LAST_NAMES : UK_LAST_NAMES;
  
  let fullName = '';
  let photo = '';
  let attempts = 0;
  const maxAttempts = 100;

  let savedMaleAvatars: string[] = [];
  let savedFemaleAvatars: string[] = [];
  if (typeof window !== 'undefined') {
    try {
      const rawMale = localStorage.getItem('id_gen_saved_male_avatars');
      if (rawMale) {
        const parsed = JSON.parse(rawMale);
        if (Array.isArray(parsed)) savedMaleAvatars = parsed;
      }
      const rawFemale = localStorage.getItem('id_gen_saved_female_avatars');
      if (rawFemale) {
        const parsed = JSON.parse(rawFemale);
        if (Array.isArray(parsed)) savedFemaleAvatars = parsed;
      }
    } catch {
      // ignore storage read error
    }
  }

  const allMaleAvatars = [...savedMaleAvatars, ...MALE_AVATARS];
  const allFemaleAvatars = [...savedFemaleAvatars, ...FEMALE_AVATARS];

  do {
    let firstName: string;
    if (gender === 'male') {
      firstName = countryType === 'Kenya' ? getRandomElement(KENYA_MALE_FIRST_NAMES) : countryType === 'Germany' ? getRandomElement(GERMANY_MALE_FIRST_NAMES) : countryType === 'Australia' ? getRandomElement(AUSTRALIA_MALE_FIRST_NAMES) : countryType === 'USA' ? getRandomElement(US_MALE_FIRST_NAMES) : countryType === 'Canada' ? getRandomElement(CANADA_MALE_FIRST_NAMES) : countryType === 'India' ? getRandomElement(INDIA_MALE_FIRST_NAMES) : countryType === 'France' ? getRandomElement(FRANCE_MALE_FIRST_NAMES) : countryType === 'Italy' ? getRandomElement(ITALY_MALE_FIRST_NAMES) : countryType === 'Ireland' ? getRandomElement(IRELAND_MALE_FIRST_NAMES) : countryType === 'Austria' ? getRandomElement(AUSTRIA_MALE_FIRST_NAMES) : countryType === 'Malaysia' ? getRandomElement(MALAYSIA_MALE_FIRST_NAMES) : countryType === 'Bangladesh' ? getRandomElement(BANGLADESH_MALE_FIRST_NAMES) : countryType === 'Taiwan' ? getRandomElement(TAIWAN_MALE_FIRST_NAMES) : countryType === 'Spain' ? getRandomElement(SPAIN_MALE_FIRST_NAMES) : getRandomElement(UK_MALE_FIRST_NAMES);
      photo = getRandomElement(allMaleAvatars);
    } else {
      firstName = countryType === 'Kenya' ? getRandomElement(KENYA_FEMALE_FIRST_NAMES) : countryType === 'Germany' ? getRandomElement(GERMANY_FEMALE_FIRST_NAMES) : countryType === 'Australia' ? getRandomElement(AUSTRALIA_FEMALE_FIRST_NAMES) : countryType === 'USA' ? getRandomElement(US_FEMALE_FIRST_NAMES) : countryType === 'Canada' ? getRandomElement(CANADA_FEMALE_FIRST_NAMES) : countryType === 'India' ? getRandomElement(INDIA_FEMALE_FIRST_NAMES) : countryType === 'France' ? getRandomElement(FRANCE_FEMALE_FIRST_NAMES) : countryType === 'Italy' ? getRandomElement(ITALY_FEMALE_FIRST_NAMES) : countryType === 'Ireland' ? getRandomElement(IRELAND_FEMALE_FIRST_NAMES) : countryType === 'Austria' ? getRandomElement(AUSTRIA_FEMALE_FIRST_NAMES) : countryType === 'Malaysia' ? getRandomElement(MALAYSIA_FEMALE_FIRST_NAMES) : countryType === 'Bangladesh' ? getRandomElement(BANGLADESH_FEMALE_FIRST_NAMES) : countryType === 'Taiwan' ? getRandomElement(TAIWAN_FEMALE_FIRST_NAMES) : countryType === 'Spain' ? getRandomElement(SPAIN_FEMALE_FIRST_NAMES) : getRandomElement(UK_FEMALE_FIRST_NAMES);
      photo = getRandomElement(allFemaleAvatars);
    }
    const lastName = getRandomElement(lastNamePool);
    fullName = cleanDiacritics(`${firstName} ${lastName}`).toUpperCase();
    attempts++;
  } while (usedNames.has(fullName) && attempts < maxAttempts);

  usedNames.add(fullName);
  
  const phone = getRandomPhoneNumber(countryType);

  const isAirUni = uniClean.includes('air') && (uniClean.includes('univ') || uniClean.includes('us'));
  const isArtSchool = uniClean.includes('school of art');
  const isBusinessLawSchool = university === 'School of Business and Law';
  const isFrenchBusinessSchool = countryType === 'France' && uniClean.includes('school of business');
  const isFrenchLawSchool = countryType === 'France' && university === 'University of Law';
  const airUniCourses = [
    'Air & Space Power Strategy',
    'Master of Military Operational Art & Science',
    'Aerospace Studies & Leadership',
    'Cyber Warfare & Security Operations',
    'National Security & Strategic Studies',
    'Aeronautical Science & Flight Operations'
  ];
  const artSchoolCourses = [
    'BA (Hons) Fine Art',
    'BA (Hons) Graphic Communication & Design',
    'BA (Hons) Illustration & Printmaking',
    'BA (Hons) Contemporary Art Practice',
    'Foundation Diploma in Art and Design',
    'BA (Hons) Photography & Digital Arts'
  ];
  const businessLawCourses = [
    'LLB (Hons) Law',
    'BA (Hons) Business Management',
    'BSc (Hons) Accounting and Finance',
    'BA (Hons) International Business',
    'LLM Corporate and Commercial Law'
  ];
  const frenchBusinessCourses = [
    'Bachelor in International Business',
    'Master in Management (Grande École)',
    'MSc in International Finance',
    'BBA Global Marketing & Luxury',
    'MSc Digital Strategy & Innovation'
  ];
  const frenchLawCourses = [
    'Licence en Droit (LLB)',
    'Master en Droit des Affaires',
    'Master Droit Public et Administration',
    'Master Droit Européen et International',
    'Master Droit Social'
  ];

  return {
    universityName: university,
    studentName: fullName,
    dob: '12 May 2005', // Default or random
    studentId: getRandomId(university),
    phone: phone,
    address: university === 'University of the People'
      ? `${details.address}, ${details.postcode}, USA`
      : `${details.address}, ${details.postcode}, ${countryType === 'UK' ? 'UK' : countryType === 'USA' ? 'USA' : countryType === 'Canada' ? 'Canada' : countryType === 'India' ? 'India' : countryType === 'France' ? 'France' : countryType === 'Italy' ? 'Italy' : countryType}`,
    location: details.city,
    academicYear: '2026/2027',
    course: isAirUni
      ? getRandomElement(airUniCourses)
      : isArtSchool
      ? getRandomElement(artSchoolCourses)
      : isBusinessLawSchool
      ? getRandomElement(businessLawCourses)
      : isFrenchLawSchool
      ? getRandomElement(frenchLawCourses)
      : isFrenchBusinessSchool
      ? getRandomElement(frenchBusinessCourses)
      : getRandomElement(COURSES),
    status: 'Currently Enrolled',
    issueDate: '01 Sep 2026',
    validUntil: getRandomValidUntilDate(),
    website: isAirUni
      ? 'www.airuniversity.af.edu'
      : university.toLowerCase().includes('cranbourne')
      ? 'cesc.vic.edu.au'
      : university.toLowerCase().includes('texas')
      ? 'www.utexas.edu'
      : university.includes('Masinde Muliro')
      ? 'www.mmust.ac.ke'
      : university === 'Hudson County Community College'
      ? 'www.hccc.edu'
      : university.toLowerCase().includes('mercer')
      ? 'www.mccc.edu'
      : university.toLowerCase().includes('eastbridge')
      ? 'www.eastbridge.edu'
      : university === 'Coe College'
      ? 'www.coe.edu'
      : university === 'Houston Christian University'
      ? 'www.hc.edu'
      : university === 'Newport State University'
      ? 'www.newportstate.edu'
      : university === 'University of Glasgow'
      ? 'www.gla.ac.uk'
      : university === 'William Penn High School'
      ? 'www.colonialschooldistrict.org'
      : university === 'Stanford University'
      ? 'www.stanford.edu'
      : university === 'Med College'
      ? 'www.medcollege.edu'
      : university === 'PEA College'
      ? 'www.exeter.edu'
      : university === 'Erie Community College'
      ? 'www.ecc.edu'
      : university === 'Pitt Community College'
      ? 'www.pittcc.edu'
      : university === 'Yuba Community College'
      ? 'yc.yccd.edu'
      : university === 'Polk Community College'
      ? 'www.polk.edu'
      : university === 'Pima Community College'
      ? 'www.pima.edu'
      : university === 'Community Day (Sanger)'
      ? 'communityday.sanger.k12.ca.us'
      : university === 'Community Day (South San Francisco)'
      ? 'www.ssfusd.org'
      : university === 'Community Day (Benicia)'
      ? 'www.beniciaunified.org'
      : university === 'Community Day (Sunnyvale)'
      ? 'www.fuhsd.org'
      : university === 'Community High'
      ? 'www.cr6.net'
      : university === 'Eureka Community'
      ? 'www.hcoe.org'
      : university === 'Community School'
      ? 'merlostation.beaverton.k12.or.us'
      : university === 'Community Academy'
      ? 'www.bostonpublicschools.org'
      : university === "Marin's Community"
      ? 'www.marinschools.org'
      : university === "St. Philip's College - Alamo Colleges"
      ? 'www.alamo.edu/spc'
      : university === 'CAMS (Carson)'
      ? 'cams.lbschools.net'
      : university === 'CAMS (Canandaigua)'
      ? 'www.canandaiguaschools.org'
      : university === 'CAMHS'
      ? 'www.centrala.k12.il.us'
      : university === 'Camp Avery Park Camp'
      ? 'dss.mo.gov'
      : university === 'Campbell H S'
      ? 'www.campbellisd.org'
      : university === 'Camel'
      ? 'www.conncoll.edu'
      : university === 'Tannersville Campus-Main Campus'
      ? 'www.northampton.edu'
      : university === 'CAM the Ram'
      ? 'www.colostate.edu'
      : university === 'MANC'
      ? 'www.mnu.edu'
      : university === 'Manhattan Institute of Management'
      ? 'www.mimusa.edu'
      : university === 'Carbondale Comm H S'
      ? 'www.cchs165.jacksn.k12.il.us'
      : university === 'County Community'
      ? 'www.mcusd.org'
      : university === 'Salinas Community'
      ? 'www.montereycoe.org'
      : university === 'Commodores'
      ? 'www.frazierschooldistrict.org'
      : university === 'Global Community Hs'
      ? 'globalcommunity.org'
      : university === 'Commandos'
      ? 'marshallmetro.cps.edu'
      : university === 'Commodore'
      ? 'www.baysidehighschool.org'
      : university === 'Gateway Community Day'
      ? 'www.gatewayusd.org'
      : university === 'Mission Community Day'
      ? 'www.corcoranunified.com'
      : university === 'Hamilton Community Day'
      ? 'www.husdschools.org'
      : university === 'Durham University'
      ? 'www.durham.ac.uk'
      : university === 'Arden University'
      ? 'www.arden.ac.uk'
      : university === 'Leith School of Art'
      ? 'www.leithschoolofart.co.uk'
      : university === 'Rydon Community College'
      ? 'www.rydoncc.co.uk'
      : university === 'SSG College'
      ? 'www.ssgservices.co.uk'
      : university === 'MDA College'
      ? 'www.mdacollege.co.uk'
      : university === 'ROC College'
      ? 'www.roccollege.ac.uk'
      : university === 'Tend Training Ltd'
      ? 'www.tendtraining.co.uk'
      : university === 'Tenax Schools Trust'
      ? 'www.tenaxschoolstrust.co.uk'
      : university === 'Tennis Avenue School'
      ? 'www.tennisavenue.school'
      : university === 'Instep UK'
      ? 'www.instepuk.com'
      : university === 'CFA Institute'
      ? 'www.cfainstitute.org'
      : university === 'InspireU'
      ? 'www.inspireu.org.uk'
      : university === 'Star Institute'
      ? 'www.starinstitute.org.uk'
      : university === 'SANS Institute UK'
      ? 'www.sans.org'
      : university === 'The SMAE Institute'
      ? 'www.smaeinstitute.co.uk'
      : university === 'Caramel Rock'
      ? 'www.caramelrock.com'
      : university === 'Rochdale Training'
      ? 'www.rochdaletraining.co.uk'
      : university === 'Rock Hall School'
      ? 'www.rockhallschool.org.uk'
      : university === 'Roch C.P. School'
      ? 'www.rochcpschool.co.uk'
      : university === 'Mayfield College, Paignton'
      ? 'www.mayfieldtorbay.org'
      : university === 'Red Moor School'
      ? 'www.redmoorschool.co.uk'
      : university === 'Roehampton Hospital School'
      ? 'www.aspriscs.co.uk'
      : university === 'FE Business Limited'
      ? 'www.febusiness.co.uk'
      : university === 'Kent Business College'
      ? 'www.kentbusinesscollege.org'
      : university === 'Reed Business School'
      ? 'www.reedbusinessschool.co.uk'
      : university === 'Glas Business Solutions'
      ? 'www.glastraining.co.uk'
      : university === 'CIPS Business Training'
      ? 'www.cipsbusinesstraining.co.uk'
      : university === 'Online Business School'
      ? 'www.onlinebusinessschool.com'
      : university === 'Liverpool Business College'
      ? 'www.liverpoolbusinesscollege.com'
      : university === 'Ottawa School of Art'
      ? 'www.artottawa.ca'
      : university.toLowerCase() === 'victoria school of the arts'
      ? 'victoria.epsb.ca'
      : university === 'Etobicoke School of the Arts'
      ? 'www.esainfo.ca'
      : university === 'Ace Community College'
      ? 'www.acecommunitycollege.ca'
      : university === 'York Community College'
      ? 'www.yorkcommunitycollege.ca'
      : university === 'Delta Community College'
      ? 'www.deltasd.bc.ca'
      : university === 'Vancouver Community College'
      ? 'www.vcc.ca'
      : university === 'Northwest Community College'
      ? 'www.coastmountaincollege.ca'
      : university === 'School of Arts and Technology'
      ? 'www.esat-paris.fr'
      : university === 'School of Art of Lorraine'
      ? 'www.esalorraine.fr'
      : university === 'College Le college autrement'
      ? 'www.lecollegeautrement.fr'
      : university === 'SAAN College'
      ? 'www.saan-college.fr'
      : university === 'Wani College'
      ? 'www.wani-college.nc'
      : university === 'Plum College'
      ? 'www.plum-college.nc'
      : university === 'Yate College'
      ? 'www.yate-college.nc'
      : university === 'Titan College' || university === 'Collège Titan'
      ? 'www.clg-titan.ac-reunion.fr'
      : university === 'Bebel College'
      ? 'www.clg-bebel.ac-guadeloupe.fr'
      : university === 'Paris School of Business'
      ? 'www.psbedu.paris'
      : university === 'EKLYA School of Business'
      ? 'www.eklya.fr'
      : university === 'National School of Business'
      ? 'www.nsb-paris.fr'
      : university === 'IGENSIA School of Business'
      ? 'www.igensia-business-school.fr'
      : university === 'Rennes School of Business'
      ? 'www.rennes-sb.com'
      : university === 'School of La Monne'
      ? 'www.saint-saturnin.fr'
      : university === 'School Of La Fraternité'
      ? 'www.ambilly.fr'
      : university === 'University of Law'
      ? 'droit.univ-nantes.fr'
      : university === 'Lycée UFA'
      ? 'www.schweisguth.eu'
      : university === 'Lycée du Barp'
      ? 'blogpeda.ac-bordeaux.fr/lyceedubarp'
      : university === 'Lycée Sévigné (Compiègne)'
      ? 'www.sevigne-compiegne.fr'
      : university === 'Lycée Marianne'
      ? 'www.lycee-marianne.fr'
      : university === 'Lycée Sévigné (Saint-Étienne)'
      ? 'www.saint-michel-enseignement.com'
      : university === 'Lycée Thionville'
      ? 'www.charlemagne-thionville.fr'
      : university === 'Lycée Freyssinet'
      ? 'www.lycee-freyssinet.fr'
      : university === 'Lycée Lamartine'
      ? 'www.ac-paris.fr'
      : university === 'Lycee Sasserno'
      ? 'www.sasserno.com'
      : university === 'Institute F2i'
      ? 'www.institut-f2i.fr'
      : university === 'Institut nemo'
      ? 'www.institutnemo.fr'
      : university === 'Kiwi institute'
      ? 'www.kiwi-institute.fr'
      : university === 'Institut Monge'
      ? 'www.institut-monge.fr'
      : university === 'filea institut'
      ? 'www.filea-formation.com'
      : university === 'Institute of IADE'
      ? 'www.chu-toulouse.fr'
      : university === 'Cannes Université'
      ? 'www.cannes-universite.fr'
      : university === 'HESAM University'
      ? 'www.hesam.eu'
      : university === 'Data University'
      ? 'www.u-bordeaux.fr'
      : university === 'École 89'
      ? 'ecole-89.com'
      : university === 'École Axe Sud'
      ? 'www.ecoles-conde.com'
      : university === 'École Hourdé'
      ? 'www.hourde.com'
      : university === 'École Jaelys'
      ? 'www.ecoles-jaelys.com'
      : university === 'Ecole CATC'
      ? 'www.catc.fr'
      : university === 'Ecole GARTI'
      ? 'www.ecolegarti.com'
      : university === 'Ecole elementaire privee Ecole du Luat'
      ? 'www.collegeduluat.com'
      : university === 'Ecole Monteleger'
      ? 'www.monteleger.fr'
      : university === 'Vsm Cfa'
      ? 'www.vsmcfa.com'
      : university === 'CFAAH'
      ? 'citesciencesvertes.educagri.fr'
      : university === 'Cfa Albi'
      ? 'www.cfa-albi.fr'
      : university === 'CFA SDMI'
      ? 'www.sdmi-edu.fr'
      : university === 'Greta CFA'
      ? 'www.greta-cfa-paysdelaloire.fr'
      : university === 'CFA CEFPF'
      ? 'www.cefpf.com'
      : university === 'CFA Afipe'
      ? 'www.afipe.fr'
      : university === 'Cfa Alterline'
      ? 'www.alterline.fr'
      : university === 'University and cultural institutions'
      ? 'www.must.edu.tw'
      : university === 'University of Kang Ning'
      ? 'www.ukn.edu.tw'
      : university === 'University of Taipei'
      ? 'www.utaipei.edu.tw'
      : university === 'University of the People'
      ? 'www.uopeople.edu'
      : university.startsWith('Asia University')
      ? 'www.asia.edu.tw'
      : university === 'Toko University'
      ? 'www.toko.edu.tw'
      : university === 'CTBC University of Technology'
      ? 'www.ctbctech.edu.tw'
      : university === 'MeisterCampus'
      ? 'www.hwk-koeln.de'
      : university === 'Meine Fernakademie'
      ? 'www.meine-fernakademie.de'
      : university === 'Jade College'
      ? 'www.jade-hs.de'
      : university === 'Hansa College'
      ? 'www.hansa-kolleg.de'
      : university === 'Driland College'
      ? 'www.driland-kolleg.de'
      : university === 'Cusanos College'
      ? 'www.cusanus.de'
      : university === 'Explorer Community'
      ? 'www.semper-schulen.de'
      : university === 'NBS School Community'
      ? 'www.nbs-roedermark.de'
      : university === 'Mali Community School'
      ? 'www.malischule.de'
      : university === 'Community College Haar'
      ? 'www.vhs-haar.de'
      : university === 'Instituto HM'
      ? 'www.hmhospitales.com'
      : university === 'Instituto Biophysics Institute'
      ? 'www.biofisika.org'
      : university === 'Instituto Cefa'
      ? 'www.cefaformacion.com'
      : university === 'Instituto Cots'
      ? 'www.cotsalicante.com'
      : university === 'Instituto de PeraladaPERALADA Institute'
      ? 'agora.xtec.cat/insperalada'
      : university === 'Instituto RTVE.'
      ? 'www.rtve.es/instituto'
      : university === 'Instituto IESO'
      ? 'www.institutoieso.com'
      : university === 'Instituto Tiana'
      ? 'agora.xtec.cat/instiana'
      : university === 'Instituto barrutialde'
      ? 'www.barrutialde.eus'
      : university === 'Instituto Zabalburu'
      ? 'www.zabalburu.org'
      : university === 'BRITO Instituto'
      ? 'www.britoinstituto.com'
      : university === 'Instituto INTER'
      ? 'www.institutointer.com'
      : university === 'Vic Institute'
      ? 'www.ivic.cat'
      : university === 'UNIE Universidad'
      ? 'www.universidadunie.com'
      : university === 'Universidad de León'
      ? 'www.unileon.es'
      : university === 'Universidade Vigo'
      ? 'www.uvigo.gal'
      : university === 'Universidad de Jaén'
      ? 'www.ujaen.es'
      : university === 'Universidad Nebrija'
      ? 'www.nebrija.com'
      : university === 'Universidad Europea'
      ? 'www.universidadeuropea.com'
      : university === 'Universidad de Cadiz'
      ? 'www.uca.es'
      : university === 'Universidad Popular'
      ? 'www.calasparra.org'
      : university === 'Centro Fpe Centro Cívico'
      ? 'www.elvisodelalcor.org'
      : university === 'Centro'
      ? 'www.santiagodecalatrava.es'
      : university === 'Centro Fpe Centro De Formación'
      ? 'www.badolatosa.es'
      : university === 'Centro Fpe Centro De Comercio'
      ? 'www.herrera.es'
      : university === 'Centro Fpe Centro Unico'
      ? 'www.lospalacios.org'
      : university === 'Centro Fpo Centro De Empresas'
      ? 'www.castillejadelcampo.es'
      : university === 'Centro Fpe Centro De Empresas'
      ? 'www.casariche.es'
      : university === 'Centro Fpe Centro Ime Sevilla'
      ? 'www.juntadeandalucia.es'
      : university === 'Centro de FP'
      ? 'www.sopenasevilla.org'
      : university === 'Centro Ceas'
      ? 'www.centroceas.es'
      : university === 'Centro Fpo'
      ? 'www.salteras.es'
      : university === 'Centro De Dia (Cehegín)'
      ? 'www.cehegin.es'
      : university === 'Centro De Dia (Alicante)'
      ? 'www.orihuela.es'
      : university === 'Centro De Día'
      ? 'www.jabalquinto.es'
      : university === 'CentrosD2'
      ? 'www.centrosd2.com'
      : university === 'Centro Fpe Centro De Belleza Carmen'
      ? 'www.pilas.es'
      : university === 'Centro Fpe Centro De Formación Aguadulce'
      ? 'www.aguadulce.es'
      : university === 'Centro Fpe Arenal Centro De Foramción'
      ? 'www.arenalformacion.es'
      : university === 'Centro Fpe Centro De Formación Móstoles'
      ? 'www.alcaladeguadaira.es'
      : university === 'Centro Fpe Centro Cívico Los Silos'
      ? 'www.larinconada.es'
      : university === 'Colegio CEI'
      ? 'www.colegiocei.es'
      : university === 'Colegio Exa'
      ? 'www.colegioexa.es'
      : university === 'Colegio SIL'
      ? 'www.colegiosil.com'
      : university === 'Colegio Jara'
      ? 'www.colegiozolavaldemorillo.es'
      : university === 'Colegio JABY'
      ? 'www.colegiojaby.com'
      : countryType === 'Taiwan'
      ? `www.${university.toLowerCase().replace(/[^a-z0-9]/g, '-')}.edu.tw`
      : countryType === 'Spain'
      ? `www.${university.toLowerCase().replace(/[^a-z0-9]/g, '-')}.es`
      : countryType === 'France'
      ? `www.${university.toLowerCase().replace(/[^a-z0-9]/g, '-')}.fr`
      : countryType === 'Germany'
      ? `www.${university.toLowerCase().replace(/[^a-z0-9]/g, '-')}.de`
      : countryType === 'UK'
      ? `www.${university.toLowerCase().replace(/[^a-z0-9]/g, '-')}.ac.uk`
      : `www.${university.toLowerCase().replace(/[^a-z0-9]/g, '-')}.edu`,
    photo: photo,
    logo: null,
    bloodGroup: getRandomElement(bloodGroups),
    emergencyContact: getRandomPhoneNumber(countryType),
    gender,
  };
};

/**
 * Strip trailing disambiguation brackets like "(Portsmouth)" or "(Ilford)" from a school name
 * when rendering the school title on an ID card, while keeping compound names untouched.
 */
export const formatCardSchoolTitle = (rawName?: string, fallback = ''): string => {
  const cleaned = (rawName || fallback).replace(/\*$/, '').trim();
  const match = cleaned.match(/^([^(]+?)\s*\([^)]+\)\s*$/);
  return match ? match[1].trim() : cleaned;
};
