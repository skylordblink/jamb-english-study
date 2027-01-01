// Christian Religious Studies, Section C (Gospels and Acts). Themes and passages follow the IBASS syllabus.
// Notes and questions are original to this app. None is a JAMB past question.
// In every question the FIRST option is the correct one.
(function () {
  const C = window.CONTENT;
  const c = (id, name, refs, notes, rows) => {
    C.TOPICS[id] = { name, section: "R3", subject: "crs" };
    C.LESSONS.push({ topic: id, title: name, html: `<p><b>Read:</b> ${refs}</p>\n${notes}` });
    C.add(id, rows);
  };

  c("rbirth", "The birth and early life of Jesus", "Lk. 1:5-66; 1:26-2:52; Mt. 1:18-2:23; 3:1-12; Jn. 1:6-8, 19-37; 3:22-36", `
<ul><li><b>John</b>: born to the old couple <b>Zechariah</b> and <b>Elizabeth</b>; announced by <b>Gabriel</b>; Zechariah was dumb until the naming. John was the <b>forerunner</b>, preaching repentance.</li>
<li><b>Jesus</b>: Gabriel announced to <b>Mary</b> at Nazareth. Born at <b>Bethlehem</b>. Luke: manger and <b>shepherds</b>. Matthew: <b>wise men</b>, the flight to Egypt, Herod's killing of children.</li>
<li>Presented in the temple (<b>Simeon</b> and <b>Anna</b>). At <b>twelve</b> he stayed in the temple among the teachers.</li></ul>`, [
    ["John the Baptist's parents were", "Zechariah and Elizabeth|Joseph and Mary|Simeon and Anna|Elkanah and Hannah", "Lk. 1:5."],
    ["Zechariah became unable to speak because he", "did not believe the angel's message|broke the Sabbath|entered the wrong court|refused the name John", "Lk. 1:20."],
    ["The angel who announced both births was", "Gabriel|Michael|Raphael|a seraph", "Lk. 1."],
    ["Which Gospel tells of the shepherds at Jesus' birth?", "Luke|Matthew|Mark|John", "Lk. 2."],
    ["Which Gospel tells of the wise men?", "Matthew|Luke|Mark|John", "Mt. 2."],
    ["Joseph took the child to Egypt to escape", "Herod|Pilate|Caesar Augustus|Caiaphas", "Mt. 2:13."],
    ["At what age did Jesus stay behind in the temple?", "twelve|eight|thirty|seven", "Lk. 2:42."],
    ["John's main role was to", "prepare the way for Jesus|lead an army against Rome|serve as high priest|collect the temple tax", "The forerunner."]
  ]);

  c("rbaptism", "The baptism and temptation of Jesus", "Mt. 3:13-17; 4:1-11; Mk. 1:9-13; Lk. 3:21-22; 4:1-13", `
<p>John baptised Jesus in the <b>Jordan</b> "to fulfil all righteousness". The heavens opened, the Spirit came like a <b>dove</b> and a voice said, "This is my beloved Son."</p>
<p>The Spirit led him into the wilderness for <b>forty days</b>. Temptations (Matthew's order): <b>stones to bread</b>, <b>leap from the temple</b>, <b>worship the devil for the kingdoms</b>. Jesus answered each from Deuteronomy. Luke puts the temple temptation last.</p>`, [
    ["Jesus was baptised in the river", "Jordan|Nile|Kishon|Euphrates", "Mt. 3:13."],
    ["At the baptism the Spirit descended like", "a dove|fire|a cloud|a wind only", "Mt. 3:16."],
    ["Jesus was tempted in the wilderness for", "forty days|three days|seven days|forty years", "Mt. 4:2."],
    ["The first temptation in Matthew was to", "turn stones into bread|jump from the temple|worship Satan|call down fire", "He was hungry."],
    ["\"Man shall not live by bread alone\" answered the temptation about", "turning stones to bread|the kingdoms of the world|the temple pinnacle|paying tax", "Deut. 8:3."],
    ["Which Gospel places the temptation at the temple last?", "Luke|Matthew|Mark|John", "Lk. 4:9."],
    ["Jesus overcame the temptations mainly by", "relying on the word of God|performing signs|asking John for help|fleeing to Galilee", "\"It is written.\""],
    ["Jesus said his baptism was to", "fulfil all righteousness|confess his own sins|join the Pharisees|become a priest of Levi", "Mt. 3:15."]
  ]);

  c("rdisciples", "Discipleship", "Mt. 4:18-22; 9:9-13; 8:19-22; Mk. 1:16-20; 2:13-17; Lk. 5:1-11, 27-32; 9:57-62; 14:25-33", `
<p>The first called were the fishermen <b>Simon Peter</b> and <b>Andrew</b>, then <b>James</b> and <b>John</b>, sons of Zebedee. <b>Levi (Matthew)</b> was called from the tax office.</p>
<h3>Demands</h3><p>Follow at once; deny self and carry the cross; put Jesus before family and possessions; do not look back; count the cost.</p>`, [
    ["Which pair of brothers was called while casting nets?", "Simon and Andrew|Philip and Nathanael|Thomas and Judas|Matthew and Levi", "Mk. 1:16."],
    ["James and John were the sons of", "Zebedee|Alphaeus|Jonah|Zechariah", "Mk. 1:19."],
    ["Levi was called while he was", "sitting at the tax office|mending nets|sitting under a fig tree|praying in the temple", "Lk. 5:27."],
    ["When criticised for eating with sinners, Jesus said he came to call", "sinners|the righteous|only priests|the rich", "Mk. 2:17."],
    ["\"No one who puts his hand to the plough and looks back\" is", "fit for the kingdom of God|able to farm|forgiven|called a Pharisee", "Lk. 9:62."],
    ["Jesus said the Son of man had nowhere to", "lay his head|keep his money|preach|be baptised", "Mt. 8:20."],
    ["A disciple must be ready to", "carry his own cross|keep all his possessions|avoid all opposition|follow only on feast days", "Lk. 14:27."],
    ["The examples of the tower builder and the king going to war teach us to", "count the cost|build strong walls|love war|save money for ourselves", "Lk. 14:28-32."]
  ]);

  c("rmiracles", "Miracles", "Mt. 8; 14:13-33; Mk. 5; 9:14-29; 10:46-52; Lk. 7:1-17; 17:11-19; Jn. 2:1-11; 5:1-17; 9:1-12; 11:1-45", `
<ul><li><b>Nature</b>: stilling the storm; feeding the 5,000 (five loaves, two fish); walking on the sea; water to wine at <b>Cana</b>.</li>
<li><b>Raising</b>: <b>Lazarus</b> at Bethany; <b>Jairus'</b> daughter; the widow's son at <b>Nain</b>.</li>
<li><b>Healing</b>: lepers (ten, one Samaritan returned thanks); the paralytic at the pool of <b>Bethzatha</b>; the centurion's servant; the man born blind; <b>Bartimaeus</b>.</li>
<li><b>Exorcism</b>: the Gerasene demoniac ("Legion"); the epileptic boy.</li></ul>
<p>They show Jesus' power and compassion and call for faith.</p>`, [
    ["Jesus' first sign in John's Gospel was at", "Cana|Nain|Bethany|Capernaum", "Water into wine."],
    ["The five thousand were fed with", "five loaves and two fish|seven loaves and few fish|manna and quails|twelve baskets of bread only", "Mk. 6:38."],
    ["Jesus raised the widow's son at", "Nain|Bethany|Jericho|Cana", "Lk. 7:11."],
    ["Lazarus was the brother of", "Mary and Martha|Peter and Andrew|James and John|Jairus", "Jn. 11."],
    ["Of the ten lepers cleansed, the one who returned was", "a Samaritan|a Roman|a Pharisee|a Levite", "Lk. 17:16."],
    ["Who asked Jesus only to \"say the word\" for a servant's healing?", "a centurion|Jairus|Nicodemus|Herod", "Mt. 8:8."],
    ["The Gerasene demoniac gave his name as", "Legion|Bartimaeus|Barabbas|Beelzebul", "Mk. 5:9."],
    ["The healing at the pool of Bethzatha caused opposition because it was done on the", "Sabbath|Passover night|Day of Pentecost|fast day of John", "Jn. 5:9-16."]
  ]);

  c("rparables", "The parables", "Mt. 13; 18:12-14; 22:1-14; Mk. 4:1-20; Lk. 10:25-37; 12:13-21; 15; 16:19-31; 18:2-14", `
<p>A <b>parable</b> is an earthly story with a heavenly meaning.</p>
<ul><li><b>Kingdom</b>: sower, weeds, drag-net, wedding garment.</li>
<li><b>God's love</b>: lost sheep, lost coin, prodigal son.</li>
<li><b>Love for others</b>: good Samaritan; rich man and Lazarus.</li>
<li><b>Wealth</b>: rich fool.</li>
<li><b>Prayer</b>: persistent widow and unjust judge; Pharisee and tax collector.</li></ul>`, [
    ["In the parable of the sower, the seed is", "the word|money|the disciples' nets|the temple", "Mk. 4:14."],
    ["Seed on rocky ground stands for hearers who", "fall away when trouble comes|never hear at all|bear a hundredfold|are choked by riches", "No root."],
    ["The parable of the weeds teaches that good and evil", "grow together until the harvest|are separated at once|cannot be told apart by God|do not exist in the church", "Mt. 13:30."],
    ["The parable of the prodigal son mainly shows", "God's love and forgiveness|the value of saving|the duty of farmers|the danger of travel", "Lk. 15."],
    ["In the good Samaritan story, who passed by first?", "a priest|a Levite|a lawyer|an innkeeper", "Lk. 10:31."],
    ["The rich fool's mistake was to", "trust in his stored wealth and forget God|give all to the poor|refuse to build|borrow money", "Lk. 12:20-21."],
    ["The persistent widow teaches that we should", "pray always and not lose heart|go to court often|avoid judges|fast in public", "Lk. 18:1."],
    ["Who went home justified from the temple?", "the tax collector|the Pharisee|both men|neither man", "Lk. 18:14."]
  ]);

  c("rsermon", "Sermon on the Mount", "Mt. 5, 6; Lk. 6:17-26", `
<ul><li><b>Beatitudes</b>: blessed are the poor in spirit, mourners, meek, those who hunger for righteousness, merciful, pure in heart, peacemakers, persecuted.</li>
<li>Disciples are <b>salt</b> and <b>light</b>.</li><li>Jesus came not to abolish the law but to <b>fulfil</b> it: anger, lust, oaths, love of enemies.</li>
<li>Give, pray (the Lord's Prayer) and fast in secret.</li><li>Lay up treasure in heaven; no one can serve two masters; seek first God's kingdom.</li></ul>
<p>Luke's version is on level ground and adds "woes".</p>`, [
    ["\"Blessed are the pure in heart, for they shall", "see God|inherit the earth|be comforted|be filled", "Mt. 5:8."],
    ["\"Blessed are the meek, for they shall", "inherit the earth|see God|obtain mercy|be called sons of God", "Mt. 5:5."],
    ["Peacemakers shall be called", "sons of God|friends of Caesar|prophets|kings", "Mt. 5:9."],
    ["Jesus said he came to", "fulfil the law and the prophets|abolish the law|replace Moses with the scribes|ignore the prophets", "Mt. 5:17."],
    ["Towards enemies, Jesus taught his followers to", "love them and pray for them|repay them in kind|avoid them forever|take them to court", "Mt. 5:44."],
    ["Giving, prayer and fasting should be done", "sincerely and in secret|to be seen by people|only in the temple|once a year", "Mt. 6."],
    ["\"You cannot serve God and", "mammon|Caesar|your parents|your neighbour", "Mt. 6:24."],
    ["Which Gospel adds \"woes\" after the blessings?", "Luke|Matthew|Mark|John", "Lk. 6:24-26."]
  ]);

  c("rmission", "Mission of the disciples", "Mt. 10:5-15; Mk. 6:7-13; Lk. 9:1-6; 10:1-24", `
<ul><li><b>The Twelve</b>: given authority over demons and diseases; sent to "the lost sheep of the house of Israel"; in Mark sent <b>two by two</b>; to take little with them; shake the dust off their feet where rejected.</li>
<li><b>The Seventy</b> (Luke only): sent two by two ahead of Jesus; "the harvest is plentiful, but the labourers are few". They returned with joy; Jesus told them to rejoice that their names are written in heaven.</li></ul>`, [
    ["In Mark, the Twelve were sent out", "two by two|one by one|all together|in groups of seven", "Mk. 6:7."],
    ["In Matthew, the Twelve were first told to go to", "the lost sheep of the house of Israel|the Samaritan towns|Rome|the Gentiles only", "Mt. 10:6."],
    ["Which Gospel records the mission of the Seventy?", "Luke|Matthew|Mark|John", "Lk. 10."],
    ["Where rejected, the disciples were to", "shake off the dust from their feet|call down fire|stay and argue|pay a fine", "Mt. 10:14."],
    ["\"The harvest is plentiful, but the labourers are", "few|lazy|many|unpaid", "Lk. 10:2."],
    ["The Seventy returned", "with joy|in fear|without any success|as prisoners", "Lk. 10:17."],
    ["Jesus told the Seventy to rejoice mainly because", "their names are written in heaven|demons feared them|they had earned money|crowds praised them", "Lk. 10:20."],
    ["The instruction about taking little on the journey taught them to", "depend on God's provision|avoid all people|start a business|return quickly", "Trust."]
  ]);

  c("rconfession", "The great confession", "Mt. 16:13-20; Mk. 8:27-30; Lk. 9:18-22", `
<p>At <b>Caesarea Philippi</b> Jesus asked, "Who do men say that I am?" Answers: John the Baptist, Elijah, Jeremiah or one of the prophets. <b>Peter</b> replied, "You are the <b>Christ</b>, the Son of the living God."</p>
<p>Matthew adds: "On this rock I will build my church" and the <b>keys of the kingdom</b>. Jesus charged them to tell no one and began to teach about his suffering. Luke notes that Jesus had been <b>praying</b>.</p>`, [
    ["The great confession was made near", "Caesarea Philippi|Capernaum|Jericho|Bethany", "Mt. 16:13."],
    ["Who confessed Jesus as the Christ?", "Peter|John|Thomas|Andrew", "Mt. 16:16."],
    ["Which was one popular opinion about Jesus?", "that he was Elijah|that he was Moses' brother|that he was a Roman|that he was the high priest", "Mk. 8:28."],
    ["Which Gospel records the promise of the keys of the kingdom?", "Matthew|Mark|Luke|John", "Mt. 16:19."],
    ["Luke says that before the question Jesus had been", "praying|sleeping|teaching in a boat|eating with Pharisees", "Lk. 9:18."],
    ["After the confession Jesus told them to", "tell no one|announce it in Jerusalem|write it down|baptise the crowds", "Mk. 8:30."],
    ["Jesus then began to teach that the Son of man must", "suffer, be killed and rise again|become king by force|leave for Egypt|abolish the temple tax", "Mk. 8:31."],
    ["\"Christ\" means", "the anointed one|the teacher|the prophet of Nazareth|the high priest", "Messiah."]
  ]);

  c("rtransfiguration", "The Transfiguration", "Mt. 17:1-13; Mk. 9:2-13; Lk. 9:28-36", `
<p>Jesus took <b>Peter, James and John</b> up a high mountain. His face shone and his clothes became dazzling. <b>Moses</b> (the Law) and <b>Elijah</b> (the Prophets) talked with him. Peter offered three booths. A voice from the cloud said, "This is my beloved Son... <b>listen to him</b>."</p>
<p>Luke says they spoke of his <b>departure</b> at Jerusalem. It strengthened the disciples and confirmed who Jesus is.</p>`, [
    ["Which disciples were at the Transfiguration?", "Peter, James and John|Peter, Andrew and Philip|Thomas, Matthew and Judas|all twelve", "Mt. 17:1."],
    ["The two who appeared with Jesus were", "Moses and Elijah|Abraham and David|Isaiah and Jeremiah|Elijah and Elisha", "Mt. 17:3."],
    ["Moses and Elijah stand for", "the Law and the Prophets|priests and kings|Jews and Gentiles|faith and works", "Old covenant witnesses."],
    ["Peter offered to make", "three booths|an altar of stone|a temple|a boat", "Mk. 9:5."],
    ["The voice from the cloud told the disciples to", "listen to him|fast for forty days|go to Galilee|build the church at once", "Mk. 9:7."],
    ["Luke says the conversation was about Jesus'", "departure to be accomplished at Jerusalem|birth at Bethlehem|baptism in the Jordan|childhood", "Lk. 9:31."],
    ["Coming down the mountain, Jesus told them to keep silent until", "the Son of man had risen from the dead|the feast ended|John was released|they reached Rome", "Mk. 9:9."],
    ["Jesus said the Elijah who was to come referred to", "John the Baptist|Peter|Moses|himself", "Mt. 17:13."]
  ]);

  c("rentry", "Triumphal entry and cleansing of the temple", "Mt. 21:1-17; Mk. 11:1-19; Lk. 19:29-48", `
<p>Jesus rode into Jerusalem on a <b>colt</b> (donkey), fulfilling Zechariah's prophecy of a humble king. People spread clothes and branches and cried "<b>Hosanna</b>".</p>
<p>In the temple he drove out sellers and money-changers: "My house shall be called a house of prayer, but you make it a den of robbers." The chief priests and scribes sought to destroy him. Luke adds that he <b>wept over Jerusalem</b>.</p>`, [
    ["Jesus entered Jerusalem riding on", "a colt|a war horse|a camel|a chariot", "A humble king."],
    ["The crowd shouted", "Hosanna|Hallelujah only|Crucify him|Amen, Amen", "Mk. 11:9."],
    ["The entry fulfilled a prophecy of", "Zechariah|Jonah|Amos|Obadiah", "Zech. 9:9."],
    ["Jesus said the temple should be a house of", "prayer|trade|judgment|feasting", "Mt. 21:13."],
    ["Traders had made the temple a", "den of robbers|school of prophets|house of mercy|place of refuge", "Lk. 19:46."],
    ["Which Gospel tells that Jesus wept over Jerusalem on this occasion?", "Luke|Matthew|Mark|John", "Lk. 19:41."],
    ["After the cleansing, the chief priests and scribes", "sought a way to destroy him|made him a priest|followed him|paid his tax", "Mk. 11:18."],
    ["The entry showed that Jesus was a Messiah who came", "in humility and peace|to lead a revolt|to claim taxes|to escape suffering", "The donkey signals peace."]
  ]);

  c("rsupper", "The Last Supper", "Mt. 26:17-30; Mk. 14:10-26; Lk. 22:7-23; Jn. 13:2-38", `
<p>Eaten at <b>Passover</b> in an upper room prepared by Peter and John. Jesus foretold his betrayal by <b>Judas Iscariot</b>, who had agreed to hand him over for money. He gave <b>bread</b> ("this is my body") and <b>cup</b> ("my blood of the covenant").</p>
<p>John records that Jesus <b>washed the disciples' feet</b> and gave a <b>new commandment</b>: love one another. He also foretold Peter's denial.</p>`, [
    ["The Last Supper was a meal at the time of", "Passover|Pentecost|Tabernacles|Dedication", "Mk. 14:12."],
    ["Who betrayed Jesus?", "Judas Iscariot|Simon Peter|Thomas|Barabbas", "Mk. 14:10."],
    ["The bread at the supper represents Jesus'", "body|word only|kingdom|robe", "\"This is my body.\""],
    ["The cup represents Jesus'", "blood of the covenant|tears|baptism by John|victory over Rome", "Mk. 14:24."],
    ["Which Gospel records the washing of feet?", "John|Matthew|Mark|Luke", "Jn. 13."],
    ["Washing the disciples' feet taught", "humble service|ritual purity for priests|obedience to Rome|fasting", "An example."],
    ["The new commandment was to", "love one another|offer sacrifices|keep the new moon|avoid Samaritans", "Jn. 13:34."],
    ["At the supper Jesus foretold that Peter would", "deny him three times|betray him for silver|die before him that night|leave for Galilee at once", "Jn. 13:38."]
  ]);

  c("rtrial", "Trials and death of Jesus", "Mt. 26:36-75; 27:11-66; Mk. 14:53-15:47; Lk. 22:66-23:56; Jn. 18:28-19:42", `
<ul><li>Arrested at <b>Gethsemane</b>.</li><li><b>Sanhedrin</b> under the high priest (<b>Caiaphas</b>): charged with blasphemy.</li><li><b>Pilate</b>: charged with claiming to be king; found no fault, but released <b>Barabbas</b>.</li><li><b>Herod</b> (Luke only) mocked him and sent him back.</li>
<li><b>Simon of Cyrene</b> carried the cross; crucified at <b>Golgotha</b> between two criminals; darkness; the temple curtain torn; buried by <b>Joseph of Arimathea</b>.</li></ul>
<h3>Seven words</h3><p>"Father, forgive them"; "Today you will be with me in Paradise"; "Woman, behold your son"; "My God, my God, why...?"; "I thirst"; "It is finished"; "Into your hands I commit my spirit."</p>`, [
    ["Jesus was arrested at", "Gethsemane|Golgotha|Bethlehem|the Jordan", "Mk. 14:32-46."],
    ["The council charged Jesus mainly with", "blasphemy|theft|desertion|tax fraud", "Mk. 14:64."],
    ["The Roman governor who sentenced him was", "Pontius Pilate|Herod the Great|Felix|Festus", "Mk. 15."],
    ["Only Luke records a hearing before", "Herod|Pilate|Caiaphas|the Sanhedrin", "Lk. 23:7."],
    ["The prisoner released instead of Jesus was", "Barabbas|Bartimaeus|Barnabas|Lazarus", "Mk. 15:15."],
    ["Who was forced to carry the cross?", "Simon of Cyrene|Simon Peter|Joseph of Arimathea|Nicodemus", "Mk. 15:21."],
    ["Jesus was buried in the tomb of", "Joseph of Arimathea|Lazarus|Caiaphas|Simon the leper", "Mt. 27:57-60."],
    ["\"It is finished\" is recorded in", "John|Matthew|Mark|Luke", "Jn. 19:30."]
  ]);

  c("rresurrection", "Resurrection, appearances and ascension", "Mt. 28; Mk. 16; Lk. 24; Jn. 20; Acts 1:1-11", `
<p>On the <b>first day of the week</b> women led by <b>Mary Magdalene</b> found the tomb empty. The risen Jesus appeared to Mary, to two disciples on the road to <b>Emmaus</b> (known in the breaking of bread), and to the disciples; <b>Thomas</b> doubted until he saw.</p>
<p><b>Great Commission</b>: make disciples of all nations, baptising them. After <b>forty days</b> he ascended; angels said he would return in the same way.</p>`, [
    ["The tomb was found empty on the", "first day of the week|Sabbath|fifth day|day of Pentecost", "Lk. 24:1."],
    ["The two disciples met the risen Jesus on the road to", "Emmaus|Damascus|Jericho|Gaza", "Lk. 24:13."],
    ["They recognised him when he", "broke bread|walked on water|showed a sword|quoted Caesar", "Lk. 24:30-31."],
    ["Which disciple would not believe without seeing the wounds?", "Thomas|Philip|Andrew|Matthew", "Jn. 20:25."],
    ["The Great Commission in Matthew is to", "make disciples of all nations|build a new temple|remain in Galilee|collect an offering", "Mt. 28:19."],
    ["Jesus ascended how long after rising?", "forty days|three days|fifty days|one year", "Acts 1:3."],
    ["At the ascension the angels said Jesus would", "come in the same way as he went|never return|appear only in the temple|return after seven days", "Acts 1:11."],
    ["Matthew says the guards were bribed to say that", "the disciples stole the body|Jesus had not died|an earthquake hid the tomb|Pilate moved the body", "Mt. 28:12-13."]
  ]);

  c("riam", "Jesus' teaching about himself", "Jn. 1:4-8, 29-34; 4:7-15; 6:25-58; 8:12; 9:1-5; 10:1-18; 11:25; 15:1-11", `
<ul><li><b>Living water</b>: to the Samaritan woman at Jacob's well.</li><li><b>Bread of life</b>: after the feeding.</li><li><b>Light of the world</b>.</li><li><b>Door</b> of the sheep and <b>Good Shepherd</b>, who lays down his life.</li><li><b>Lamb of God</b> (said by John the Baptist).</li><li><b>Resurrection and the life</b>: to Martha.</li><li><b>True vine</b>: disciples are branches that must abide in him.</li></ul>`, [
    ["Jesus spoke of living water to", "a Samaritan woman|Martha|Nicodemus|Pilate", "Jn. 4."],
    ["\"I am the bread of life\" followed", "the feeding of the crowd|the raising of Lazarus|the wedding at Cana|the cleansing of the temple", "Jn. 6."],
    ["\"I am the light of the world\" means he", "gives guidance and life in place of darkness|made the sun|rules Rome|keeps the temple lamps", "Jn. 8:12."],
    ["The good shepherd", "lays down his life for the sheep|flees when the wolf comes|works only for wages|sells the flock", "Jn. 10:11."],
    ["Who called Jesus \"the Lamb of God\"?", "John the Baptist|Peter|Andrew's mother|Thomas", "Jn. 1:29."],
    ["\"I am the resurrection and the life\" was said to", "Martha|Mary the mother of Jesus|the Samaritan woman|Salome", "Jn. 11:25."],
    ["In the picture of the vine, the disciples are the", "branches|vinedresser|roots|wine", "Jn. 15:5."],
    ["A branch bears fruit only if it", "abides in the vine|is cut off|grows alone|is planted in Jerusalem", "Jn. 15:4."]
  ]);

  c("rlove", "Love", "Jn. 3:16-18; 13:34-35; 15:12-13; 1 Cor. 13; 1 Jn. 4:7-21", `
<p><b>God's love</b>: he gave his only Son so that believers have eternal life.</p>
<p><b>Love for one another</b>: the mark of disciples; the greatest love is to lay down one's life for friends.</p>
<p><b>1 Cor. 13</b>: love is patient and kind, not jealous or boastful; faith, hope and love remain, and the greatest is <b>love</b>. "God is love" (1 Jn. 4).</p>`, [
    ["\"For God so loved the world that he gave his only Son\" is", "John 3:16|1 Corinthians 13:1|Acts 2:1|Matthew 5:3", "Jn. 3:16."],
    ["People will know Jesus' disciples by their", "love for one another|long prayers|dress|miracles alone", "Jn. 13:35."],
    ["The greatest love is to", "lay down one's life for friends|give a tenth|greet one's brothers|keep the Sabbath", "Jn. 15:13."],
    ["Of faith, hope and love, the greatest is", "love|faith|hope|all are least", "1 Cor. 13:13."],
    ["According to Paul, love is", "patient and kind|boastful|quick to resent|jealous", "1 Cor. 13:4."],
    ["\"God is love\" is found in", "1 John 4|Romans 13|James 1|Acts 10", "1 Jn. 4:8."],
    ["One who says he loves God but hates his brother is", "a liar|perfect|only weak|a prophet", "1 Jn. 4:20."],
    ["Without love, speaking in tongues is like", "a noisy gong|a sharp sword|a lamp|living water", "1 Cor. 13:1."]
  ]);

  c("rfellowship", "Fellowship in the early Church", "Acts 1:15-26; 2:41-47; 4:32-37; 5:1-11; 6:1-6", `
<p>Believers devoted themselves to the apostles' teaching, fellowship, breaking of bread and prayers. They had <b>all things in common</b>; <b>Barnabas</b> sold a field. <b>Matthias</b> replaced Judas.</p>
<p><b>Problems</b>: <b>Ananias and Sapphira</b> lied about their gift and died; the <b>Hellenists'</b> widows were neglected, so <b>seven</b> men, including Stephen and Philip, were chosen to serve.</p>`, [
    ["Who was chosen to replace Judas?", "Matthias|Barnabas|Stephen|Silas", "Acts 1:26."],
    ["The early believers had", "all things in common|separate tables for the poor|no meetings|a king", "Acts 2:44."],
    ["Who sold a field and gave the money to the apostles?", "Barnabas|Ananias|Simon|Cornelius", "Acts 4:36-37."],
    ["The sin of Ananias and Sapphira was", "lying about their gift|refusing to sell anything|worshipping idols|stealing from widows", "Acts 5."],
    ["The complaint in Acts 6 was that some widows were", "neglected in the daily distribution|forbidden to pray|taxed heavily|sent away from Jerusalem", "Acts 6:1."],
    ["How many men were chosen to serve tables?", "seven|twelve|three|seventy", "Acts 6:3."],
    ["One of those chosen was", "Stephen|Peter|James|Paul", "Acts 6:5."],
    ["Communal living helped the Church because it", "showed love and met needs, and many joined|made members rich|ended all persecution|replaced preaching", "Acts 2:47."]
  ]);

  c("rpentecost", "The Holy Spirit and the mission of the Church", "Acts 1:8; 2:1-41; 8:4-40", `
<p>Jesus promised power to be witnesses in <b>Jerusalem, Judea, Samaria and the end of the earth</b>.</p>
<p>At <b>Pentecost</b>: a sound like a rushing <b>wind</b>, <b>tongues as of fire</b>, speaking in other languages. <b>Peter</b> preached (quoting <b>Joel</b>) and about <b>3,000</b> were added.</p>
<p><b>Philip</b> preached in Samaria (Simon the magician) and baptised the <b>Ethiopian eunuch</b>, who was reading <b>Isaiah</b>.</p>`, [
    ["The Holy Spirit came on the day of", "Pentecost|Passover|Atonement|Purim", "Acts 2:1."],
    ["Signs of the Spirit's coming included", "a sound like wind and tongues as of fire|an earthquake and snow|manna and quails|a pillar of salt", "Acts 2:2-3."],
    ["Peter explained the event by quoting the prophet", "Joel|Jonah|Hosea|Haggai", "Acts 2:16."],
    ["About how many were added that day?", "three thousand|one hundred and twenty|five thousand|seventy", "Acts 2:41."],
    ["Who preached in Samaria after the persecution?", "Philip|Paul|Matthias|Barnabas", "Acts 8:5."],
    ["Simon the magician tried to", "buy the power of the Holy Spirit|burn his books|join the Sanhedrin|heal Philip", "Acts 8:18-19."],
    ["The Ethiopian official was reading from", "Isaiah|Genesis|Psalms|Daniel", "Acts 8:28-32."],
    ["In Acts 1:8 the witness was to begin in", "Jerusalem|Rome|Antioch|Samaria", "Then outward."]
  ]);

  c("ropposition", "Opposition to the Gospel", "Acts 3; 4:1-22; 5:17-42; 6:8-15; 7; 8:1-3; 9:1-2; 12:1-24; 16:11-40; 19:23-41; 21:27-36", `
<ul><li><b>Peter and John</b> healed a lame man at the Beautiful Gate and were arrested. <b>Gamaliel</b> advised caution. Herod killed <b>James</b> and jailed Peter, whom an angel freed.</li>
<li><b>Stephen</b>: first martyr, stoned; Saul approved.</li><li><b>Saul</b> ravaged the church; believers scattered and spread the word.</li>
<li><b>Paul</b>: beaten and jailed at <b>Philippi</b> (an earthquake; the jailer believed); a riot at <b>Ephesus</b> led by Demetrius; seized in the temple at Jerusalem.</li></ul>`, [
    ["Peter and John were arrested after healing", "a lame man at the Beautiful Gate|a blind man at Jericho|a leper in Samaria|a girl at Philippi", "Acts 3-4."],
    ["The Pharisee who advised the council to let the apostles alone was", "Gamaliel|Caiaphas|Nicodemus|Annas", "Acts 5:34."],
    ["The first Christian martyr was", "Stephen|James|Peter|Philip", "Acts 7."],
    ["Who guarded the clothes and approved of Stephen's death?", "Saul|Barnabas|Gamaliel|Herod", "Acts 7:58; 8:1."],
    ["One result of the persecution was that", "the believers scattered and preached|preaching stopped|the apostles left the faith|the Church moved to Egypt only", "Acts 8:4."],
    ["At Philippi Paul and Silas in prison were", "praying and singing hymns|sleeping|planning escape|writing to Rome", "Acts 16:25."],
    ["The riot at Ephesus was started by", "Demetrius, a silversmith|Simon, a tanner|Alexander the high priest|a Roman centurion", "Acts 19:24."],
    ["Which apostle did Herod kill with the sword?", "James the brother of John|Peter|Andrew|Thomas", "Acts 12:2."]
  ]);

  c("rgentiles", "Mission to the Gentiles", "Acts 9:1-30; 10; 13; 14:1-20; 15:1-35; 22:4-21; 26:9-18; Gal. 2", `
<ul><li><b>Saul</b> met the risen Jesus on the road to <b>Damascus</b>; <b>Ananias</b> laid hands on him.</li>
<li><b>Cornelius</b>, a centurion at Caesarea: Peter's vision of a sheet; God shows no partiality.</li>
<li>The church at <b>Antioch</b> sent <b>Barnabas and Saul</b>.</li>
<li><b>Council of Jerusalem</b>: Gentiles need not be circumcised; they were to abstain from food offered to idols, blood, what is strangled and unchastity. <b>James</b> gave the judgment.</li></ul>`, [
    ["Saul was converted on the road to", "Damascus|Emmaus|Gaza|Antioch", "Acts 9."],
    ["Who was sent to restore Saul's sight?", "Ananias|Barnabas|Peter|Silas", "Acts 9:17."],
    ["Cornelius was", "a Roman centurion|a Jewish priest|a Samaritan magician|an Ethiopian official", "Acts 10:1."],
    ["Peter's vision of the sheet taught him", "not to call any person common or unclean|to fast for forty days|to return to fishing|to avoid Gentiles", "Acts 10:28."],
    ["Barnabas and Saul were sent out from the church at", "Antioch|Jerusalem|Rome|Corinth", "Acts 13:1-3."],
    ["The Council of Jerusalem decided that Gentile believers", "need not be circumcised|must keep the whole law|could not be baptised|must move to Jerusalem", "Acts 15."],
    ["Who gave the judgment at the council?", "James|Stephen|Cornelius|Philip", "Acts 15:13-21."],
    ["At Lystra the people thought Paul and Barnabas were", "gods|spies|Roman officers|magicians from Egypt", "Acts 14:11-12."]
  ]);
})();
