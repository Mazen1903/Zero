import { ZikrSeries } from '@/shared/types/supplications';

export const HADITH_SUPPLICATIONS: ZikrSeries[] = [
  {
      id: 'hadith-based',
      title: 'Hadith-based Supplications',
      description: 'A collection of supplications derived from the sayings and teachings of the Prophet Muhammad (ﷺ).',
      categories: ['hadith'],
      icon: 'book',
      subcategories: [
          {
              id: 'virtues-general',
              name: 'Virtues & General Remembrance',
              description: 'The virtue of remembering Allah and general dhikr',
              icon: 'star',
              category: 'Virtues & General Remembrance',
              subSubCategories: [
                  {
                      id: 'virtue-remembering-allah',
                      name: 'The Virtue of Remembering Allah',
                      description: 'Supplications highlighting the virtue and reward of remembering Allah',
                      category: 'Virtues & General Remembrance',
                      duas: [
                          {
                              id: '1-1',
                              title: 'Tahlil - La ilaha illa Allah',
                              arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
                              transliteration: 'Lā ilāha illā Allāhu waḥdahu lā sharīka lahu, lahu al-mulku wa lahu al-ḥamdu, wa huwa ʿalā kulli shay\'in qadīr',
                              translation: 'There is no god but Allah alone, with no partner. To Him belongs the dominion and to Him belongs all praise, and He has power over all things.',
                              subSubCategory: 'The Virtue of Remembering Allah',
                              occasion: 'General remembrance',
                              reference: 'Bukhari and Muslim',
                              repetitions: 100,
                              category: 'Virtues & General Remembrance'
                          }
                      ]
                  },
                  {
                      id: 'excellence-remembering-allah',
                      name: 'The Excellence of Remembering Allah',
                      description: 'Supplications demonstrating the excellence and benefits of dhikr',
                      category: 'Virtues & General Remembrance',
                      duas: [
                          {
                              id: '1-2',
                              title: 'Subhan Allah wa bihamdihi',
                              arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
                              transliteration: 'Subḥān Allāhi wa biḥamdih',
                              translation: 'Glory be to Allah and praise be to Him.',
                              subSubCategory: 'The Excellence of Remembering Allah',
                              occasion: 'General remembrance',
                              reference: 'Bukhari and Muslim',
                              fullReference: 'The Prophet (ﷺ) said: "Whoever says \'Glory be to Allah and praise be to Him\' (Subhan Allah wa bihamdihi) a hundred times during the day, his sins are wiped away, even if they are like the foam of the sea." [Bukhari and Muslim]\n\nThis simple yet powerful dhikr carries immense reward. The combination of glorifying Allah (Subhan Allah) while simultaneously praising Him (wa bihamdihi) acknowledges both His perfection and our gratitude. The Prophet (ﷺ) emphasized that even saying this 100 times can lead to complete forgiveness of sins, no matter how numerous they may be.',
                              repetitions: 100,
                              category: 'Virtues & General Remembrance'
                          }
                      ]
                  },
                  {
                      id: 'excellence-salawat',
                      name: 'The Excellence of Asking for Allah\'s Blessings Upon the Prophet (ﷺ)',
                      description: 'Supplications for sending blessings upon Prophet Muhammad (ﷺ)',
                      category: 'Virtues & General Remembrance',
                      duas: [
                          {
                              id: '1-3',
                              title: 'Salawat Ibrahimiyyah',
                              arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
                              transliteration: 'Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammadin kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīma innaka ḥamīdun majīd',
                              translation: 'O Allah, send prayers upon Muhammad and upon the family of Muhammad as You sent prayers upon Ibrahim and upon the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.',
                              subSubCategory: 'The Excellence of Asking for Allah\'s Blessings Upon the Prophet (ﷺ)',
                              occasion: 'Sending blessings upon the Prophet',
                              reference: 'Bukhari and Muslim',
                              repetitions: 10,
                              category: 'Virtues & General Remembrance'
                          }
                      ]
                  },
                  {
                      id: 'prophet-glorification',
                      name: 'How the Prophet (ﷺ) Glorified Allah',
                      description: 'Dhikr and glorification as practiced by Prophet Muhammad (ﷺ)',
                      category: 'Virtues & General Remembrance',
                      duas: [
                          {
                              id: '1-4',
                              title: 'The Four Phrases of Dhikr',
                              arabic: 'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ',
                              transliteration: 'Subḥān Allāhi wal-ḥamdu lillāhi wa lā ilāha illā Allāhu wa Allāhu akbar',
                              translation: 'Glory be to Allah, and praise be to Allah, and there is no god but Allah, and Allah is the Greatest.',
                              subSubCategory: 'How the Prophet (ﷺ) Glorified Allah',
                              occasion: 'General glorification',
                              reference: 'Muslim',
                              repetitions: 25,
                              category: 'Virtues & General Remembrance'
                          }
                      ]
                  },
                  {
                      id: 'goodness-community-etiquette',
                      name: 'Types of Goodness and Good Etiquette for Community Life',
                      description: 'Supplications for righteousness and good conduct in community living',
                      category: 'Virtues & General Remembrance',
                      duas: [
                          {
                              id: '1-5',
                              title: 'Dua for Good in Both Worlds',
                              arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
                              transliteration: 'Rabbanā ātinā fī ad-dunyā ḥasanatan wa fī al-ākhirati ḥasanatan wa qinā ʿadhāb an-nār',
                              translation: 'Our Lord, give us good in this world and good in the next world, and save us from the punishment of the Fire.',
                              subSubCategory: 'Types of Goodness and Good Etiquette for Community Life',
                              occasion: 'For goodness in this life and the next',
                              reference: 'Quran 2:201',
                              repetitions: 7,
                              category: 'Virtues & General Remembrance'
                          }
                      ]
                  },
                  {
                      id: 'istikharah',
                      name: 'For Seeking Allah\'s Counsel (Istikharah)',
                      description: 'Supplications for seeking divine guidance in decision-making',
                      category: 'Virtues & General Remembrance',
                      duas: [
                          {
                              id: '1-6',
                              title: 'Istikharah Prayer',
                              arabic: 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ',
                              transliteration: 'Allāhumma innī astakhīruka bi-ʿilmika, wa astaqdiruka bi-qudratika, wa as\'aluka min faḍlika al-ʿaẓīm',
                              translation: 'O Allah, I seek Your guidance through Your knowledge, and I seek Your strength through Your power, and I ask You from Your great bounty.',
                              subSubCategory: 'For Seeking Allah\'s Counsel (Istikharah)',
                              occasion: 'When seeking guidance for a decision',
                              reference: 'Bukhari',
                              repetitions: 1,
                              category: 'Virtues & General Remembrance'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'clothing',
              name: 'Clothing',
              description: 'Supplications related to dressing and clothing',
              icon: 'shirt',
              category: 'Clothing',
              subSubCategories: [
                  {
                      id: 'getting-dressed',
                      name: 'When Getting Dressed',
                      description: 'Supplications for when putting on everyday clothing',
                      category: 'Clothing',
                      duas: [
                          {
                              id: '2-1',
                              title: 'Dua When Putting on Clothes',
                              arabic: 'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
                              transliteration: 'Al-ḥamdu lillāhi alladhī kasānī hādhā ath-thawba wa razaqanīhi min ghayri ḥawlin minnī wa lā quwwah',
                              translation: 'Praise be to Allah who has clothed me with this garment and provided it for me without any power or strength from me.',
                              subSubCategory: 'When Getting Dressed',
                              occasion: 'When putting on clothes',
                              reference: 'Abu Dawud, Tirmidhi',
                              repetitions: 1,
                              category: 'Clothing'
                          }
                      ]
                  },
                  {
                      id: 'new-clothes',
                      name: 'When Putting on New Clothes',
                      description: 'Supplications specifically for wearing new garments',
                      category: 'Clothing',
                      duas: [
                          {
                              id: '2-2',
                              title: 'Dua for New Clothes',
                              arabic: 'اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ خَيْرَهُ وَخَيْرَ مَا صُنِعَ لَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ',
                              transliteration: 'Allāhumma laka al-ḥamdu anta kasawtanīhi, as\'aluka khayrahu wa khayra mā ṣuniʿa lahu, wa aʿūdhu bika min sharrih wa sharri mā ṣuniʿa lah',
                              translation: 'O Allah, praise be to You. You have clothed me with this. I ask You for its good and the good of what it was made for, and I seek refuge in You from its evil and the evil of what it was made for.',
                              subSubCategory: 'When Putting on New Clothes',
                              occasion: 'When wearing new clothes',
                              reference: 'Abu Dawud, Tirmidhi',
                              fullReference: 'This comprehensive dua acknowledges Allah as the provider of clothing while seeking protection from any potential harm. The Prophet (ﷺ) taught us to be grateful for Allah\'s blessings while also seeking His protection from any negative aspects. This reflects the Islamic principle of seeking good while avoiding harm in all aspects of life.',
                              repetitions: 1,
                              category: 'Clothing'
                          }
                      ]
                  },
                  {
                      id: 'blessing-others-clothes',
                      name: 'For Someone Who Has Put on New Clothes',
                      description: 'Supplications to say when someone else gets new clothes',
                      category: 'Clothing',
                      duas: [
                          {
                              id: '2-3',
                              title: 'Dua for Someone Wearing New Clothes',
                              arabic: 'تُبْلِي وَيُخْلِفُ اللَّهُ تَعَالَى',
                              transliteration: 'Tublī wa yukhlifu Allāhu taʿālā',
                              translation: 'May you wear it out and may Allah replace it (with something better).',
                              subSubCategory: 'For Someone Who Has Put on New Clothes',
                              occasion: 'Blessing someone with new clothes',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Clothing'
                          }
                      ]
                  },
                  {
                      id: 'undressing',
                      name: 'Before Undressing',
                      description: 'Supplications for when removing clothes',
                      category: 'Clothing',
                      duas: [
                          {
                              id: '2-4',
                              title: 'Bismillah Before Undressing',
                              arabic: 'بِسْمِ اللَّهِ',
                              transliteration: 'Bismillāh',
                              translation: 'In the name of Allah.',
                              subSubCategory: 'Before Undressing',
                              occasion: 'Before removing clothes',
                              reference: 'Tirmidhi',
                              repetitions: 1,
                              category: 'Clothing'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'restroom-purification',
              name: 'Restroom & Purification',
              description: 'Supplications for restroom use and purification',
              icon: 'water',
              category: 'Restroom & Purification',
              subSubCategories: [
                  {
                      id: 'entering-restroom',
                      name: 'Before Entering the Restroom',
                      description: 'Supplications for seeking protection before using the restroom',
                      category: 'Restroom & Purification',
                      duas: [
                          {
                              id: '3-1',
                              title: 'Seeking Refuge from Evil',
                              arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
                              transliteration: 'Allāhumma innī aʿūdhu bika min al-khubuthi wal-khabā\'ith',
                              translation: 'O Allah, I seek refuge in You from the male and female devils.',
                              subSubCategory: 'Before Entering the Restroom',
                              occasion: 'Before entering the restroom',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Restroom & Purification'
                          }
                      ]
                  },
                  {
                      id: 'leaving-restroom',
                      name: 'After Leaving the Restroom',
                      description: 'Supplications upon exiting the restroom',
                      category: 'Restroom & Purification',
                      duas: [
                          {
                              id: '3-2',
                              title: 'Seeking Forgiveness',
                              arabic: 'غُفْرَانَكَ',
                              transliteration: 'Ghufrānak',
                              translation: 'I seek Your forgiveness.',
                              subSubCategory: 'After Leaving the Restroom',
                              occasion: 'After leaving the restroom',
                              reference: 'Abu Dawud, Tirmidhi',
                              repetitions: 1,
                              category: 'Restroom & Purification'
                          }
                      ]
                  },
                  {
                      id: 'ablution',
                      name: 'Ablution (Wudu)',
                      description: 'Supplications related to performing ablution',
                      category: 'Restroom & Purification',
                      duas: [
                          {
                              id: '3-3',
                              title: 'Before Performing Ablution',
                              arabic: 'بِسْمِ اللَّهِ',
                              transliteration: 'Bismillāh',
                              translation: 'In the name of Allah.',
                              subSubCategory: 'Ablution (Wudu)',
                              occasion: 'Before ablution',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Restroom & Purification'
                          },
                          {
                              id: '3-4',
                              title: 'Upon Completing Ablution',
                              arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
                              transliteration: 'Ashhadu an lā ilāha illā Allāhu waḥdahu lā sharīka lahu, wa ashhadu anna Muḥammadan ʿabduhu wa rasūluh',
                              translation: 'I bear witness that there is no god but Allah alone, with no partner, and I bear witness that Muhammad is His servant and messenger.',
                              subSubCategory: 'Ablution (Wudu)',
                              occasion: 'After completing ablution',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Restroom & Purification'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'home',
              name: 'Home',
              description: 'Supplications for entering and leaving the home',
              icon: 'home',
              category: 'Home',
              subSubCategories: [
                  {
                      id: 'leaving-home',
                      name: 'When Leaving the Home',
                      description: 'Supplications for protection and guidance when going out',
                      category: 'Home',
                      duas: [
                          {
                              id: '4-1',
                              title: 'Tawakkul - Trust in Allah',
                              arabic: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
                              transliteration: 'Bismillāh, tawakkaltu ʿalā Allāh, wa lā ḥawla wa lā quwwata illā billāh',
                              translation: 'In the name of Allah, I trust in Allah, and there is no power and no strength except with Allah.',
                              subSubCategory: 'When Leaving the Home',
                              occasion: 'When leaving home',
                              reference: 'Abu Dawud, Tirmidhi',
                              repetitions: 1,
                              category: 'Home'
                          }
                      ]
                  },
                  {
                      id: 'entering-home',
                      name: 'Upon Entering the Home',
                      description: 'Supplications for blessing and protection when returning home',
                      category: 'Home',
                      duas: [
                          {
                              id: '4-2',
                              title: 'Entering with Allah\'s Name',
                              arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
                              transliteration: 'Bismillāhi walajna, wa bismillāhi kharajna, wa ʿalā Allāhi rabbinā tawakkalnā',
                              translation: 'In the name of Allah we enter, and in the name of Allah we leave, and upon Allah our Lord we trust.',
                              subSubCategory: 'Upon Entering the Home',
                              occasion: 'When entering home',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Home'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'mosque-athan',
              name: 'Mosque & Prayer Call (Athan)',
              description: 'Supplications for mosque visits and responding to the call to prayer',
              icon: 'business',
              category: 'Mosque & Prayer Call',
              subSubCategories: [
                  {
                      id: 'going-to-mosque',
                      name: 'When Going to the Mosque',
                      description: 'Supplications for spiritual preparation before mosque visits',
                      category: 'Mosque & Prayer Call',
                      duas: [
                          {
                              id: '5-1',
                              title: 'Dua for Spiritual Light',
                              arabic: 'اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا',
                              transliteration: 'Allāhumma ijʿal fī qalbī nūran, wa fī lisānī nūran, wa fī samʿī nūran, wa fī baṣarī nūran',
                              translation: 'O Allah, place light in my heart, light in my tongue, light in my hearing, and light in my sight.',
                              subSubCategory: 'When Going to the Mosque',
                              occasion: 'When going to the mosque',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Mosque & Prayer Call'
                          }
                      ]
                  },
                  {
                      id: 'entering-mosque',
                      name: 'Upon Entering the Mosque',
                      description: 'Supplications for seeking protection when entering the mosque',
                      category: 'Mosque & Prayer Call',
                      duas: [
                          {
                              id: '5-2',
                              title: 'Seeking Refuge from Satan',
                              arabic: 'أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ',
                              transliteration: 'Aʿūdhu billāhi al-ʿaẓīm, wa bi-wajhihi al-karīm, wa sulṭānihi al-qadīm, min ash-shayṭāni ar-rajīm',
                              translation: 'I seek refuge in Allah the Mighty, in His Noble Face, and in His eternal authority from Satan the accursed.',
                              subSubCategory: 'Upon Entering the Mosque',
                              occasion: 'When entering the mosque',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Mosque & Prayer Call'
                          }
                      ]
                  },
                  {
                      id: 'leaving-mosque',
                      name: 'Upon Leaving the Mosque',
                      description: 'Supplications when departing from the mosque',
                      category: 'Mosque & Prayer Call',
                      duas: [
                          {
                              id: '5-3',
                              title: 'Seeking Allah\'s Bounty',
                              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ وَرَحْمَتِكَ',
                              transliteration: 'Allāhumma innī as\'aluka min faḍlika wa raḥmatik',
                              translation: 'O Allah, I ask You from Your bounty and mercy.',
                              subSubCategory: 'Upon Leaving the Mosque',
                              occasion: 'When leaving the mosque',
                              reference: 'Ibn Majah',
                              repetitions: 1,
                              category: 'Mosque & Prayer Call'
                          }
                      ]
                  },
                  {
                      id: 'athan-response',
                      name: 'When Hearing the Athan',
                      description: 'Supplications in response to the call to prayer',
                      category: 'Mosque & Prayer Call',
                      duas: [
                          {
                              id: '5-4',
                              title: 'Dua After Athan',
                              arabic: 'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ',
                              transliteration: 'Allāhumma rabba hādhihi ad-daʿwati at-tāmmah, wa aṣ-ṣalāti al-qā\'imah, āti Muḥammadan al-wasīlata wal-faḍīlah',
                              translation: 'O Allah, Lord of this perfect call and established prayer, grant Muhammad the intercession and favor.',
                              subSubCategory: 'When Hearing the Athan',
                              occasion: 'After hearing the athan',
                              reference: 'Bukhari',
                              repetitions: 1,
                              category: 'Mosque & Prayer Call'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'inside-prayer',
              name: 'Inside the Prayer (Salah)',
              description: 'Supplications during different parts of the prayer',
              icon: 'person',
              category: 'Inside the Prayer',
              subSubCategories: [
                  {
                      id: 'opening-prayer',
                      name: 'Opening of Prayer',
                      description: 'Supplications at the beginning of prayer',
                      category: 'Inside the Prayer',
                      duas: [
                          {
                              id: '6-1',
                              title: 'Thana - Opening Supplication',
                              arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ',
                              transliteration: 'Subḥānaka Allāhumma wa biḥamdika, wa tabāraka ismuka, wa taʿālā jadduka, wa lā ilāha ghayruk',
                              translation: 'Glory be to You, O Allah, and praise be to You. Blessed is Your name and exalted is Your majesty. There is no god but You.',
                              subSubCategory: 'Opening of Prayer',
                              occasion: 'Opening supplication in prayer',
                              reference: 'Abu Dawud, Tirmidhi',
                              repetitions: 1,
                              category: 'Inside the Prayer'
                          }
                      ]
                  },
                  {
                      id: 'ruku-positions',
                      name: 'Ruku (Bowing) and Standing',
                      description: 'Supplications during bowing and rising from bowing',
                      category: 'Inside the Prayer',
                      duas: [
                          {
                              id: '6-2',
                              title: 'Dhikr in Ruku',
                              arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
                              transliteration: 'Subḥāna rabbiya al-ʿaẓīm',
                              translation: 'Glory be to my Lord, the Most Great.',
                              subSubCategory: 'Ruku (Bowing) and Standing',
                              occasion: 'During ruku (bowing)',
                              reference: 'Abu Dawud, Ibn Majah',
                              repetitions: 3,
                              category: 'Inside the Prayer'
                          },
                          {
                              id: '6-3',
                              title: 'Upon Rising from Ruku',
                              arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، رَبَّنَا وَلَكَ الْحَمْدُ',
                              transliteration: 'Samiʿa Allāhu liman ḥamidah, rabbanā wa laka al-ḥamd',
                              translation: 'Allah hears whoever praises Him. Our Lord, to You belongs all praise.',
                              subSubCategory: 'Ruku (Bowing) and Standing',
                              occasion: 'When rising from ruku',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Inside the Prayer'
                          }
                      ]
                  },
                  {
                      id: 'sujood-positions',
                      name: 'Sujood (Prostration) and Sitting',
                      description: 'Supplications during prostration and sitting between prostrations',
                      category: 'Inside the Prayer',
                      duas: [
                          {
                              id: '6-4',
                              title: 'Dhikr in Sujood',
                              arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
                              transliteration: 'Subḥāna rabbiya al-aʿlā',
                              translation: 'Glory be to my Lord, the Most High.',
                              subSubCategory: 'Sujood (Prostration) and Sitting',
                              occasion: 'During sujood (prostration)',
                              reference: 'Abu Dawud, Ibn Majah',
                              repetitions: 3,
                              category: 'Inside the Prayer'
                          },
                          {
                              id: '6-5',
                              title: 'Between Two Prostrations',
                              arabic: 'رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي',
                              transliteration: 'Rabbi ighfir lī, rabbi ighfir lī',
                              translation: 'My Lord, forgive me. My Lord, forgive me.',
                              subSubCategory: 'Sujood (Prostration) and Sitting',
                              occasion: 'Between two prostrations',
                              reference: 'Abu Dawud, Ibn Majah',
                              repetitions: 2,
                              category: 'Inside the Prayer'
                          }
                      ]
                  },
                  {
                      id: 'tashahhud-salawat',
                      name: 'Tashahhud and Salawat',
                      description: 'Supplications during the sitting portion of prayer',
                      category: 'Inside the Prayer',
                      duas: [
                          {
                              id: '6-6',
                              title: 'The Tashahhud',
                              arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
                              transliteration: 'At-taḥiyyātu lillāhi wa aṣ-ṣalawātu wa aṭ-ṭayyibāt, as-salāmu ʿalayka ayyuhā an-nabiyyu wa raḥmatu Allāhi wa barakātuh',
                              translation: 'All greetings, prayers and pure words are for Allah. Peace be upon you, O Prophet, and the mercy of Allah and His blessings.',
                              subSubCategory: 'Tashahhud and Salawat',
                              occasion: 'During tashahhud',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Inside the Prayer'
                          },
                          {
                              id: '6-7',
                              title: 'Salawat After Tashahhud',
                              arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
                              transliteration: 'Allāhumma ṣalli ʿalā Muḥammadin wa ʿalā āli Muḥammadin kamā ṣallayta ʿalā Ibrāhīma wa ʿalā āli Ibrāhīma innaka ḥamīdun majīd',
                              translation: 'O Allah, send prayers upon Muhammad and upon the family of Muhammad as You sent prayers upon Ibrahim and upon the family of Ibrahim. Indeed, You are Praiseworthy and Glorious.',
                              subSubCategory: 'Tashahhud and Salawat',
                              occasion: 'After tashahhud',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Inside the Prayer'
                          }
                      ]
                  },
                  {
                      id: 'ending-prayer',
                      name: 'Before Ending Prayer',
                      description: 'Supplications before concluding the prayer',
                      category: 'Inside the Prayer',
                      duas: [
                          {
                              id: '6-8',
                              title: 'Dua Before Tasleem',
                              arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
                              transliteration: 'Allāhumma aʿinnī ʿalā dhikrika wa shukrika wa ḥusni ʿibādatik',
                              translation: 'O Allah, help me to remember You, to thank You, and to worship You in the best manner.',
                              subSubCategory: 'Before Ending Prayer',
                              occasion: 'Before ending prayer',
                              reference: 'Abu Dawud, Nasai',
                              repetitions: 1,
                              category: 'Inside the Prayer'
                          }
                      ]
                  },
                  {
                      id: 'dealing-with-whispers',
                      name: 'Dealing with Whispers in Prayer',
                      description: 'Protection from Satan\'s whispers during prayer',
                      category: 'Inside the Prayer',
                      duas: [
                          {
                              id: '6-9',
                              title: 'Against Whispers',
                              arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
                              transliteration: 'Aʿūdhu billāhi min ash-shayṭāni ar-rajīm',
                              translation: 'I seek refuge in Allah from Satan the accursed.',
                              subSubCategory: 'Dealing with Whispers in Prayer',
                              occasion: 'When experiencing whispers during prayer',
                              reference: 'Muslim',
                              repetitions: 3,
                              category: 'Inside the Prayer'
                          }
                      ]
                  },
                  {
                      id: 'after-prayer',
                      name: 'After Completing Prayer',
                      description: 'Supplications immediately after finishing prayer',
                      category: 'Inside the Prayer',
                      duas: [
                          {
                              id: '6-10',
                              title: 'Post-Prayer Dhikr',
                              arabic: 'أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
                              transliteration: 'Astaghfiru Allāh, astaghfiru Allāh, astaghfiru Allāh, Allāhumma anta as-salāmu wa minka as-salām tabārakta yā dhā al-jalāli wal-ikrām',
                              translation: 'I seek Allah\'s forgiveness (3x). O Allah, You are Peace and from You comes peace. Blessed are You, O Owner of majesty and honor.',
                              subSubCategory: 'After Completing Prayer',
                              occasion: 'After completing prayer',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Inside the Prayer'
                          }
                      ]
                  },
                  {
                      id: 'witr-prayer',
                      name: 'Witr Prayer Specific',
                      description: 'Special supplications for Witr (night) prayer',
                      category: 'Inside the Prayer',
                      duas: [
                          {
                              id: '6-11',
                              title: 'Qunut in Witr',
                              arabic: 'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ',
                              transliteration: 'Allāhumma ihdinī fīman hadayt, wa ʿāfinī fīman ʿāfayt, wa tawallānī fīman tawallayt',
                              translation: 'O Allah, guide me among those You have guided, grant me health among those You have granted health, and take me as an ally among those You have taken as allies.',
                              subSubCategory: 'Witr Prayer Specific',
                              occasion: 'During Qunut in Witr prayer',
                              reference: 'Abu Dawud, Tirmidhi',
                              repetitions: 1,
                              category: 'Inside the Prayer'
                          },
                          {
                              id: '6-12',
                              title: 'After Witr Prayer',
                              arabic: 'سُبْحَانَ الْمَلِكِ الْقُدُّوسِ',
                              transliteration: 'Subḥāna al-maliki al-quddūs',
                              translation: 'Glory be to the King, the Most Holy.',
                              subSubCategory: 'Witr Prayer Specific',
                              occasion: 'After Witr prayer',
                              reference: 'Abu Dawud, Nasai',
                              repetitions: 3,
                              category: 'Inside the Prayer'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'sleep-issues',
              name: 'Sleep Issues',
              description: 'Supplications for sleep difficulties and dreams',
              icon: 'moon',
              category: 'Sleep Issues',
              subSubCategories: [
                  {
                      id: 'sleep-difficulties',
                      name: 'When Unable to Sleep',
                      description: 'Supplications for restlessness and insomnia',
                      category: 'Sleep Issues',
                      duas: [
                          {
                              id: '7-1',
                              title: 'For Restless Nights',
                              arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
                              transliteration: 'Lā ilāha illā Allāhu waḥdahu lā sharīka lahu, lahu al-mulku wa lahu al-ḥamdu, wa huwa ʿalā kulli shay\'in qadīr',
                              translation: 'There is no god but Allah alone, with no partner. To Him belongs the dominion and to Him belongs all praise, and He has power over all things.',
                              subSubCategory: 'When Unable to Sleep',
                              occasion: 'When unable to sleep',
                              reference: 'Bukhari',
                              repetitions: 1,
                              category: 'Sleep Issues'
                          }
                      ]
                  },
                  {
                      id: 'fear-unrest',
                      name: 'Fear and Unrest Before Sleep',
                      description: 'Protection from fear and anxiety at bedtime',
                      category: 'Sleep Issues',
                      duas: [
                          {
                              id: '7-2',
                              title: 'Against Fear and Unrest',
                              arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ غَضَبِهِ وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَنْ يَحْضُرُونِ',
                              transliteration: 'Aʿūdhu bi-kalimāti Allāhi at-tāmmāti min ghaḍabihi wa ʿiqābihi, wa sharri ʿibādihi, wa min hamazāti ash-shayāṭīni wa an yaḥḍurūn',
                              translation: 'I seek refuge in the perfect words of Allah from His anger and punishment, from the evil of His servants, from the whispers of devils, and from their presence.',
                              subSubCategory: 'Fear and Unrest Before Sleep',
                              occasion: 'When experiencing fear or unrest',
                              reference: 'Abu Dawud, Tirmidhi',
                              repetitions: 1,
                              category: 'Sleep Issues'
                          }
                      ]
                  },
                  {
                      id: 'after-dreams',
                      name: 'After Seeing Dreams',
                      description: 'Supplications after good or bad dreams',
                      category: 'Sleep Issues',
                      duas: [
                          {
                              id: '7-3',
                              title: 'Response to Dreams',
                              arabic: 'الْحَمْدُ لِلَّهِ',
                              transliteration: 'Al-ḥamdu lillāh',
                              translation: 'Praise be to Allah (for good dreams). For bad dreams: I seek refuge in Allah from Satan the accursed.',
                              subSubCategory: 'After Seeing Dreams',
                              occasion: 'After dreams',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Sleep Issues'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'distress-trials',
              name: 'Distress, Trials & Protection',
              description: 'Supplications for times of difficulty and seeking protection',
              icon: 'shield',
              category: 'Distress & Protection',
              subSubCategories: [
                  {
                      id: 'worry-grief',
                      name: 'Worry and Grief',
                      description: 'Supplications for times of sadness and anxiety',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-1',
                              title: 'Master Dua for Worry',
                              arabic: 'اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ',
                              transliteration: 'Allāhumma innī ʿabduka, ibnu ʿabdika, ibnu amatika, nāṣiyatī bi-yadika, māḍin fiyya ḥukmuka, ʿadlun fiyya qaḍā\'uk',
                              translation: 'O Allah, I am Your servant, son of Your servant, son of Your maidservant. My forelock is in Your hand, Your command over me is forever executed and Your decree over me is just.',
                              subSubCategory: 'Worry and Grief',
                              occasion: 'When worried or grieved',
                              reference: 'Ahmad, Ibn Hibban',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          }
                      ]
                  },
                  {
                      id: 'general-distress',
                      name: 'Times of General Distress',
                      description: 'Supplications for overwhelming difficulties',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-2',
                              title: 'Three Declarations of Tawheed',
                              arabic: 'لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ',
                              transliteration: 'Lā ilāha illā Allāhu al-ʿaẓīmu al-ḥalīm, lā ilāha illā Allāhu rabbu al-ʿarshi al-ʿaẓīm, lā ilāha illā Allāhu rabbu as-samāwāti wa rabbu al-arḍi wa rabbu al-ʿarshi al-karīm',
                              translation: 'There is no god but Allah, the Mighty, the Forbearing. There is no god but Allah, Lord of the mighty throne. There is no god but Allah, Lord of the heavens and Lord of the earth and Lord of the noble throne.',
                              subSubCategory: 'Times of General Distress',
                              occasion: 'During distress',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          }
                      ]
                  },
                  {
                      id: 'tragedy-calamity',
                      name: 'When Tragedy Strikes',
                      description: 'Supplications for major losses and calamities',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-3',
                              title: 'Inna Lillahi wa Inna Ilayhi Rajiun',
                              arabic: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا',
                              transliteration: 'Innā lillāhi wa innā ilayhi rājiʿūn, Allāhumma ujurnī fī muṣībatī wa akhlif lī khayran minhā',
                              translation: 'Indeed we belong to Allah, and indeed to Him we will return. O Allah, reward me in my affliction and replace it with something better.',
                              subSubCategory: 'When Tragedy Strikes',
                              occasion: 'When afflicted by tragedy',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          }
                      ]
                  },
                  {
                      id: 'facing-difficulties',
                      name: 'Facing Difficulties',
                      description: 'When tasks become hard or challenging',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-4',
                              title: 'Making Difficult Things Easy',
                              arabic: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
                              transliteration: 'Allāhumma lā sahla illā mā jaʿaltahu sahlan, wa anta tajʿalu al-ḥazna idhā shi\'ta sahlan',
                              translation: 'O Allah, there is no ease except in that which You have made easy, and You make the difficult easy if it be Your will.',
                              subSubCategory: 'Facing Difficulties',
                              occasion: 'When facing difficulty',
                              reference: 'Ibn Hibban',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          }
                      ]
                  },
                  {
                      id: 'seeking-forgiveness',
                      name: 'Seeking Forgiveness and Repentance',
                      description: 'Supplications after committing sins',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-5',
                              title: 'Master Istighfar',
                              arabic: 'أَسْتَغْفِرُ اللَّهَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ',
                              transliteration: 'Astaghfiru Allāha alladhī lā ilāha illā huwa al-ḥayyu al-qayyūmu wa atūbu ilayh',
                              translation: 'I seek forgiveness from Allah, there is no god but He, the Ever-Living, the Self-Sustaining, and I repent to Him.',
                              subSubCategory: 'Seeking Forgiveness and Repentance',
                              occasion: 'After committing a sin',
                              reference: 'Abu Dawud, Tirmidhi',
                              repetitions: 3,
                              category: 'Distress & Protection'
                          },
                          {
                              id: '8-13',
                              title: 'General Repentance',
                              arabic: 'رَبِّ اغْفِرْ لِي ذَنْبِي وَخَطَئِي وَجَهْلِي',
                              transliteration: 'Rabbi ighfir lī dhanbī wa khaṭa\'ī wa jahlī',
                              translation: 'My Lord, forgive me my sin, my error, and my ignorance.',
                              subSubCategory: 'Seeking Forgiveness and Repentance',
                              occasion: 'Seeking forgiveness',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          }
                      ]
                  },
                  {
                      id: 'protection-from-evil',
                      name: 'Protection from Evil',
                      description: 'Seeking refuge from Satan and various forms of evil',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-6',
                              title: 'Against Satan\'s Whispers',
                              arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
                              transliteration: 'Aʿūdhu billāhi min ash-shayṭāni ar-rajīm',
                              translation: 'I seek refuge in Allah from Satan the accursed.',
                              subSubCategory: 'Protection from Evil',
                              occasion: 'Against Satan\'s whispers',
                              reference: 'Abu Dawud',
                              repetitions: 3,
                              category: 'Distress & Protection'
                          },
                          {
                              id: '8-7',
                              title: 'Protection from Shirk',
                              arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ شَيْئًا وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ',
                              transliteration: 'Allāhumma innī aʿūdhu bika an ushrika bika shay\'an wa anā aʿlam, wa astaghfiruka limā lā aʿlam',
                              translation: 'O Allah, I seek refuge in You from knowingly associating anything with You, and I seek Your forgiveness for what I do not know.',
                              subSubCategory: 'Protection from Evil',
                              occasion: 'Fear of committing shirk',
                              reference: 'Ahmad',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          },
                          {
                              id: '8-12',
                              title: 'Protection from All Evil',
                              arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
                              transliteration: 'Aʿūdhu bi-kalimāti Allāhi at-tāmmāti min sharri mā khalaq',
                              translation: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
                              subSubCategory: 'Protection from Evil',
                              occasion: 'Protection from devils',
                              reference: 'Muslim',
                              repetitions: 3,
                              category: 'Distress & Protection'
                          }
                      ]
                  },
                  {
                      id: 'emotional-responses',
                      name: 'Emotional Responses',
                      description: 'Dealing with anger, disappointment, and sudden emotions',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-8',
                              title: 'When Disappointed',
                              arabic: 'قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ',
                              transliteration: 'Qadaru Allāhi wa mā shā\'a faʿal',
                              translation: 'This is the decree of Allah and what He willed, He has done.',
                              subSubCategory: 'Emotional Responses',
                              occasion: 'When disappointed or facing failure',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          },
                          {
                              id: '8-9',
                              title: 'When Angry',
                              arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
                              transliteration: 'Aʿūdhu billāhi min ash-shayṭāni ar-rajīm',
                              translation: 'I seek refuge in Allah from Satan the accursed.',
                              subSubCategory: 'Emotional Responses',
                              occasion: 'When feeling angry',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          },
                          {
                              id: '8-10',
                              title: 'When Startled',
                              arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
                              transliteration: 'Lā ilāha illā Allāh',
                              translation: 'There is no god but Allah.',
                              subSubCategory: 'Emotional Responses',
                              occasion: 'When startled or surprised',
                              reference: 'Malik',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          }
                      ]
                  },
                  {
                      id: 'evil-eye-protection',
                      name: 'Protection from Evil Eye',
                      description: 'Preventing and dealing with evil eye',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-11',
                              title: 'To Prevent Evil Eye',
                              arabic: 'اللَّهُمَّ بَارِكْ عَلَيْهِ',
                              transliteration: 'Allāhumma bārik ʿalayh',
                              translation: 'O Allah, bless him/it.',
                              subSubCategory: 'Protection from Evil Eye',
                              occasion: 'To prevent evil eye',
                              reference: 'Malik',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          }
                      ]
                  },
                  {
                      id: 'faith-doubts',
                      name: 'When Having Doubts About Faith',
                      description: 'Strengthening faith during times of doubt',
                      category: 'Distress & Protection',
                      duas: [
                          {
                              id: '8-14',
                              title: 'Affirming Faith',
                              arabic: 'آمَنْتُ بِاللَّهِ وَرُسُلِهِ',
                              transliteration: 'Āmantu billāhi wa rusulih',
                              translation: 'I believe in Allah and His messengers.',
                              subSubCategory: 'When Having Doubts About Faith',
                              occasion: 'When having doubts',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Distress & Protection'
                          }
                      ]
                  }
              ]
          },

          {
              id: 'enemies-oppression',
              name: 'Enemies, Oppression & Harm',
              description: 'Protection from enemies and injustice',
              icon: 'shield-checkmark',
              category: 'Enemies & Oppression',
              subSubCategories: [
                  {
                      id: 'facing-enemies',
                      name: 'When Encountering Enemies',
                      description: 'Protection when facing hostile people',
                      category: 'Enemies & Oppression',
                      duas: [
                          {
                              id: '9-1',
                              title: 'Against Enemies and Authority',
                              arabic: 'اللَّهُمَّ إِنَّا نَجْعَلُكَ فِي نُحُورِهِمْ، وَنَعُوذُ بِكَ مِنْ شُرُورِهِمْ',
                              transliteration: 'Allāhumma innā najʿaluka fī nuḥūrihim, wa naʿūdhu bika min shurūrihim',
                              translation: 'O Allah, we place You before them, and we seek refuge in You from their evil.',
                              subSubCategory: 'When Encountering Enemies',
                              occasion: 'When facing enemies',
                              reference: 'Abu Dawud, Nasai',
                              repetitions: 1,
                              category: 'Enemies & Oppression'
                          },
                          {
                              id: '9-3',
                              title: 'Against Confederate Enemies',
                              arabic: 'اللَّهُمَّ مُنْزِلَ الْكِتَابِ، سَرِيعَ الْحِسَابِ، اهْزِمِ الْأَحْزَابَ، اللَّهُمَّ اهْزِمْهُمْ وَزَلْزِلْهُمْ',
                              transliteration: 'Allāhumma munzila al-kitāb, sarīʿa al-ḥisāb, ihzimi al-aḥzāb, Allāhumma ihzimhum wa zalzilhum',
                              translation: 'O Allah, Revealer of the Book, Swift in taking account, defeat the confederates. O Allah, defeat them and shake them.',
                              subSubCategory: 'When Encountering Enemies',
                              occasion: 'Against enemies',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Enemies & Oppression'
                          }
                      ]
                  },
                  {
                      id: 'oppressive-rulers',
                      name: 'Protection from Oppressive Rulers',
                      description: 'When fearing injustice from those in authority',
                      category: 'Enemies & Oppression',
                      duas: [
                          {
                              id: '9-2',
                              title: 'Against Ruler\'s Injustice',
                              arabic: 'اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، كُنْ لِي جَارًا مِنْ فُلَانِ بْنِ فُلَانٍ',
                              transliteration: 'Allāhumma rabba as-samāwāti as-sabʿi wa rabba al-ʿarshi al-ʿaẓīm, kun lī jāran min fulānin ibn fulān',
                              translation: 'O Allah, Lord of the seven heavens and Lord of the mighty throne, be my protector from so-and-so.',
                              subSubCategory: 'Protection from Oppressive Rulers',
                              occasion: 'When fearing injustice',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Enemies & Oppression'
                          }
                      ]
                  },
                  {
                      id: 'fear-of-harm',
                      name: 'When Fearing Harm from People',
                      description: 'General protection from people who may cause harm',
                      category: 'Enemies & Oppression',
                      duas: [
                          {
                              id: '9-4',
                              title: 'Hasbuna Allah wa Ni\'ma al-Wakeel',
                              arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
                              transliteration: 'Ḥasbunā Allāhu wa niʿma al-wakīl',
                              translation: 'Allah is sufficient for us, and He is the best Disposer of affairs.',
                              subSubCategory: 'When Fearing Harm from People',
                              occasion: 'When fearing harm from people',
                              reference: 'Bukhari',
                              repetitions: 1,
                              category: 'Enemies & Oppression'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'debts-worldly',
              name: 'Debts & Worldly Difficulties',
              description: 'Supplications for financial concerns and worldly matters',
              icon: 'card',
              category: 'Debts & Worldly Difficulties',
              subSubCategories: [
                  {
                      id: 'debt-settlement',
                      name: 'For Settling Debts',
                      description: 'Supplications for financial relief and debt settlement',
                      category: 'Debts & Worldly Difficulties',
                      duas: [
                          {
                              id: '10-1',
                              title: 'Dua for Financial Independence',
                              arabic: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
                              transliteration: 'Allāhumma ikfinī bi-ḥalālika ʿan ḥarāmika, wa aghninī bi-faḍlika ʿamman siwāk',
                              translation: 'O Allah, suffice me with what You have allowed instead of what You have forbidden, and make me independent of all others besides You.',
                              subSubCategory: 'For Settling Debts',
                              occasion: 'When in debt',
                              reference: 'Tirmidhi',
                              repetitions: 1,
                              category: 'Debts & Worldly Difficulties'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'family-marriage',
              name: 'Family, Marriage & Intimacy',
              description: 'Supplications for family occasions and relationships',
              icon: 'people',
              category: 'Family & Marriage',
              subSubCategories: [
                  {
                      id: 'birth-children',
                      name: 'Birth and Protecting Children',
                      description: 'Supplications for newborns and child protection',
                      category: 'Family & Marriage',
                      duas: [
                          {
                              id: '11-1',
                              title: 'Congratulating on Birth',
                              arabic: 'بَارَكَ اللَّهُ لَكَ فِي الْمَوْهُوبِ لَكَ، وَشَكَرْتَ الْوَاهِبَ، وَبَلَغَ أَشُدَّهُ، وَرُزِقْتَ بِرَّهُ',
                              transliteration: 'Bāraka Allāhu laka fī al-mawhūbi laka, wa shakarta al-wāhiba, wa balagha ashuddahu, wa ruziqta birrah',
                              translation: 'May Allah bless you with His gift to you, may you give thanks to the Giver, may the child reach maturity, and may you be blessed with his righteousness.',
                              subSubCategory: 'Birth and Protecting Children',
                              occasion: 'Congratulating on a birth',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Family & Marriage'
                          },
                          {
                              id: '11-2',
                              title: 'Protection for Children',
                              arabic: 'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
                              transliteration: 'Uʿīdhukumā bi-kalimāti Allāhi at-tāmmati min kulli shayṭānin wa hāmmah, wa min kulli ʿaynin lāmmah',
                              translation: 'I seek protection for you both in the perfect words of Allah from every devil and harmful thing, and from every evil eye.',
                              subSubCategory: 'Birth and Protecting Children',
                              occasion: 'Protecting children',
                              reference: 'Bukhari',
                              repetitions: 1,
                              category: 'Family & Marriage'
                          },
                          {
                              id: '11-3',
                              title: 'Aqiqah Supplication',
                              arabic: 'اللَّهُمَّ هَذِهِ عَقِيقَةُ فُلَانٍ، دَمُهَا بِدَمِهِ، وَلَحْمُهَا بِلَحْمِهِ، وَعَظْمُهَا بِعَظْمِهِ، وَشَعْرُهَا بِشَعْرِهِ، وَجِلْدُهَا بِجِلْدِهِ',
                              transliteration: 'Allāhumma hādhihi ʿaqīqatu fulān, damuhā bi-damih, wa laḥmuhā bi-laḥmih, wa ʿaẓmuhā bi-ʿaẓmih, wa shaʿruhā bi-shaʿrih, wa jilduhā bi-jildih',
                              translation: 'O Allah, this is the aqiqah of [name], its blood for his blood, its flesh for his flesh, its bones for his bones, its hair for his hair, and its skin for his skin.',
                              subSubCategory: 'Birth and Protecting Children',
                              occasion: 'During aqiqah ceremony',
                              reference: 'Bayhaqi',
                              repetitions: 1,
                              category: 'Family & Marriage'
                          }
                      ]
                  },
                  {
                      id: 'marriage-wedding',
                      name: 'Marriage and Wedding',
                      description: 'Supplications for marriage occasions and newlyweds',
                      category: 'Family & Marriage',
                      duas: [
                          {
                              id: '11-4',
                              title: 'Congratulating Newlyweds',
                              arabic: 'بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
                              transliteration: 'Bāraka Allāhu laka, wa bāraka ʿalayka, wa jamaʿa baynakumā fī khayr',
                              translation: 'May Allah bless you, and shower His blessings upon you, and bring you together in goodness.',
                              subSubCategory: 'Marriage and Wedding',
                              occasion: 'Congratulating newlyweds',
                              reference: 'Abu Dawud, Tirmidhi',
                              repetitions: 1,
                              category: 'Family & Marriage'
                          },
                          {
                              id: '11-5',
                              title: 'Wedding Night Dua',
                              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ',
                              transliteration: 'Allāhumma innī as\'aluka khayrahā wa khayra mā jabaltahā ʿalayh, wa aʿūdhu bika min sharrihā wa sharri mā jabaltahā ʿalayh',
                              translation: 'O Allah, I ask You for her good and the good of the disposition You have given her, and I take refuge in You from her evil and the evil of the disposition You have given her.',
                              subSubCategory: 'Marriage and Wedding',
                              occasion: 'Wedding night',
                              reference: 'Abu Dawud, Ibn Majah',
                              repetitions: 1,
                              category: 'Family & Marriage'
                          },
                          {
                              id: '11-6',
                              title: 'For Seeking Spouse',
                              arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ خَيْرِهَا وَخَيْرِ مَا فَطَرْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا فَطَرْتَهَا عَلَيْهِ',
                              transliteration: 'Allāhumma innī as\'aluka min khayrihā wa khayri mā faṭartahā ʿalayh, wa aʿūdhu bika min sharrihā wa sharri mā faṭartahā ʿalayh',
                              translation: 'O Allah, I ask You for the good in her and the good disposition You have created in her, and I seek refuge in You from the evil in her and the evil disposition You have created in her.',
                              subSubCategory: 'Marriage and Wedding',
                              occasion: 'When seeking a spouse',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Family & Marriage'
                          }
                      ]
                  },
                  {
                      id: 'intimacy',
                      name: 'Intimacy Between Spouses',
                      description: 'Supplications for intimate moments between married couples',
                      category: 'Family & Marriage',
                      duas: [
                          {
                              id: '11-7',
                              title: 'Before Intimacy',
                              arabic: 'بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا',
                              transliteration: 'Bismillāh, Allāhumma jannibnā ash-shayṭān, wa jannib ash-shayṭāna mā razaqtanā',
                              translation: 'In the name of Allah. O Allah, keep us away from Satan and keep Satan away from what You bestow upon us.',
                              subSubCategory: 'Intimacy Between Spouses',
                              occasion: 'Before intimacy',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Family & Marriage'
                          }
                      ]
                  },
                  {
                      id: 'family-relations',
                      name: 'Family Relations and Harmony',
                      description: 'Supplications for family peace and relationships',
                      category: 'Family & Marriage',
                      duas: [
                          {
                              id: '11-8',
                              title: 'For Family Harmony',
                              arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
                              transliteration: 'Rabbanā hab lanā min azwājinā wa dhurriyyātinā qurrata aʿyunin wa ijʿalnā lil-muttaqīna imāman',
                              translation: 'Our Lord, grant us from among our wives and offspring comfort to our eyes and make us an example for the righteous.',
                              subSubCategory: 'Family Relations and Harmony',
                              occasion: 'For family harmony',
                              reference: 'Quran 25:74',
                              repetitions: 1,
                              category: 'Family & Marriage'
                          }
                      ]
                  }
              ]
          },
          {
              id: 'illness-death',
              name: 'Illness, Death & Funeral Rites',
              description: 'Supplications for times of illness and death',
              icon: 'medical',
              category: 'Illness & Death',
              subSubCategories: [
                  {
                      id: 'visiting-sick',
                      name: 'Visiting the Sick',
                      description: 'Supplications when visiting or caring for ill people',
                      category: 'Illness & Death',
                      duas: [
                          {
                              id: '12-1',
                              title: 'Comforting the Sick',
                              arabic: 'لَا بَأْسَ، طَهُورٌ إِنْ شَاءَ اللَّهُ',
                              transliteration: 'Lā ba\'s, ṭahūrun in shā\' Allāh',
                              translation: 'No harm, it is purification, Allah willing.',
                              subSubCategory: 'Visiting the Sick',
                              occasion: 'When visiting someone who is ill',
                              reference: 'Bukhari',
                              repetitions: 1,
                              category: 'Illness & Death'
                          },
                          {
                              id: '12-2',
                              title: 'Praying for Healing',
                              arabic: 'اللَّهُمَّ أَشْفِ عَبْدَكَ، يَنْكَأُ لَكَ عَدُوًّا، أَوْ يَمْشِي لَكَ إِلَى صَلَاةٍ',
                              transliteration: 'Allāhumma ishfi ʿabdaka, yanka\'u laka ʿaduwwan, aw yamshī laka ilā ṣalāh',
                              translation: 'O Allah, heal Your servant, so that he may wound an enemy for You, or walk to prayer for You.',
                              subSubCategory: 'Visiting the Sick',
                              occasion: 'Praying for the sick',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Illness & Death'
                          },
                          {
                              id: '12-3',
                              title: 'Healing Supplication',
                              arabic: 'أَذْهِبِ الْبَاسَ، رَبَّ النَّاسِ، وَاشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
                              transliteration: 'Adhhib al-bās, rabba an-nās, wa ishfi anta ash-shāfī, lā shifā\'a illā shifā\'uk, shifā\'an lā yughādiru saqaman',
                              translation: 'Remove the hardship, Lord of mankind, and heal, You are the Healer. There is no healing except Your healing, a healing that leaves no sickness.',
                              subSubCategory: 'Visiting the Sick',
                              occasion: 'Healing supplication',
                              reference: 'Bukhari and Muslim',
                              repetitions: 3,
                              category: 'Illness & Death'
                          }
                      ]
                  },
                  {
                      id: 'personal-illness',
                      name: 'Personal Illness and Pain',
                      description: 'Supplications when personally ill or in pain',
                      category: 'Illness & Death',
                      duas: [
                          {
                              id: '12-4',
                              title: 'When in Pain',
                              arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الْأَسْقَامِ',
                              transliteration: 'Allāhumma innī aʿūdhu bika min al-baraṣi wal-junūni wal-judhāmi wa min sayyi\'i al-asqām',
                              translation: 'O Allah, I seek refuge in You from leprosy, madness, elephantiasis, and from the worst of diseases.',
                              subSubCategory: 'Personal Illness and Pain',
                              occasion: 'When suffering from illness',
                              reference: 'Abu Dawud, Nasai',
                              repetitions: 1,
                              category: 'Illness & Death'
                          },
                          {
                              id: '12-5',
                              title: 'Patience in Illness',
                              arabic: 'اللَّهُمَّ أَجِرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا',
                              transliteration: 'Allāhumma ajurnī fī muṣībatī wa akhlif lī khayran minhā',
                              translation: 'O Allah, reward me in my affliction and replace it with something better.',
                              subSubCategory: 'Personal Illness and Pain',
                              occasion: 'During personal illness',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Illness & Death'
                          }
                      ]
                  },
                  {
                      id: 'terminal-illness',
                      name: 'Terminal Illness and Approaching Death',
                      description: 'Supplications for those nearing death',
                      category: 'Illness & Death',
                      duas: [
                          {
                              id: '12-6',
                              title: 'Dua of the Terminally Ill',
                              arabic: 'اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَأَلْحِقْنِي بِالرَّفِيقِ الْأَعْلَى',
                              transliteration: 'Allāhumma ighfir lī wa irḥamnī wa alḥiqnī bir-rafīqi al-aʿlā',
                              translation: 'O Allah, forgive me, have mercy on me, and join me with the highest companions.',
                              subSubCategory: 'Terminal Illness and Approaching Death',
                              occasion: 'During terminal illness',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Illness & Death'
                          },
                          {
                              id: '12-7',
                              title: 'For One Nearing Death',
                              arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
                              transliteration: 'Lā ilāha illā Allāh',
                              translation: 'There is no god but Allah.',
                              subSubCategory: 'Terminal Illness and Approaching Death',
                              occasion: 'When nearing death',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Illness & Death'
                          }
                      ]
                  },
                  {
                      id: 'after-death',
                      name: 'After Death Occurs',
                      description: 'Supplications immediately after someone passes away',
                      category: 'Illness & Death',
                      duas: [
                          {
                              id: '12-8',
                              title: 'When Closing Eyes of Deceased',
                              arabic: 'اللَّهُمَّ اغْفِرْ لِفُلَانٍ وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ',
                              transliteration: 'Allāhumma ighfir li-fulān wa irfaʿ darajatahu fī al-mahdiyyīn',
                              translation: 'O Allah, forgive [name] and raise his rank among the rightly guided.',
                              subSubCategory: 'After Death Occurs',
                              occasion: 'When closing eyes of deceased',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Illness & Death'
                          }
                      ]
                  },
                  {
                      id: 'funeral-prayer',
                      name: 'Funeral Prayer (Janazah)',
                      description: 'Supplications during funeral prayers',
                      category: 'Illness & Death',
                      duas: [
                          {
                              id: '12-9',
                              title: 'For Adult Deceased',
                              arabic: 'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ',
                              transliteration: 'Allāhumma ighfir lahu wa irḥamhu wa ʿāfihi wa iʿfu ʿanh',
                              translation: 'O Allah, forgive him, have mercy on him, give him strength and pardon him.',
                              subSubCategory: 'Funeral Prayer (Janazah)',
                              occasion: 'During funeral prayer',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Illness & Death'
                          },
                          {
                              id: '12-10',
                              title: 'For Deceased Child',
                              arabic: 'اللَّهُمَّ اجْعَلْهُ فَرَطًا وَذُخْرًا لِوَالِدَيْهِ، وَشَفِيعًا مُجَابًا',
                              transliteration: 'Allāhumma ijʿalhu faraṭan wa dhukhran li-wālidayh, wa shafīʿan mujāban',
                              translation: 'O Allah, make him a forerunner and a treasure for his parents, and an answered intercessor.',
                              subSubCategory: 'Funeral Prayer (Janazah)',
                              occasion: 'Funeral prayer for child',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Illness & Death'
                          }
                      ]
                  },
                  {
                      id: 'condolences',
                      name: 'Offering Condolences',
                      description: 'Supplications when comforting the bereaved',
                      category: 'Illness & Death',
                      duas: [
                          {
                              id: '12-11',
                              title: 'Words of Condolence',
                              arabic: 'إِنَّ لِلَّهِ مَا أَخَذَ، وَلَهُ مَا أَعْطَى، وَكُلُّ شَيْءٍ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ',
                              transliteration: 'Inna lillāhi mā akhadh, wa lahu mā aʿṭā, wa kullu shay\'in ʿindahu bi-ajalin musamman, faltaṣbir waltaḥtasib',
                              translation: 'Indeed, to Allah belongs what He took and to Him belongs what He gave, and everything with Him has a limited time. So be patient and seek reward.',
                              subSubCategory: 'Offering Condolences',
                              occasion: 'Offering condolences',
                              reference: 'Bukhari and Muslim',
                              repetitions: 1,
                              category: 'Illness & Death'
                          }
                      ]
                  },
                  {
                      id: 'burial-rites',
                      name: 'Burial Rites',
                      description: 'Supplications during burial process',
                      category: 'Illness & Death',
                      duas: [
                          {
                              id: '12-12',
                              title: 'When Placing in Grave',
                              arabic: 'بِسْمِ اللَّهِ وَعَلَى مِلَّةِ رَسُولِ اللَّهِ',
                              transliteration: 'Bismillāhi wa ʿalā millati rasūli Allāh',
                              translation: 'In the name of Allah and upon the religion of the Messenger of Allah.',
                              subSubCategory: 'Burial Rites',
                              occasion: 'When placing deceased in grave',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Illness & Death'
                          },
                          {
                              id: '12-13',
                              title: 'After Burial',
                              arabic: 'اللَّهُمَّ اغْفِرْ لَهُ وَثَبِّتْهُ، فَإِنَّهُ الْآنَ يُسْأَلُ',
                              transliteration: 'Allāhumma ighfir lahu wa thabbithu, fa-innahu al-āna yus\'al',
                              translation: 'O Allah, forgive him and make him steadfast, for he is now being questioned.',
                              subSubCategory: 'Burial Rites',
                              occasion: 'After burial',
                              reference: 'Abu Dawud',
                              repetitions: 1,
                              category: 'Illness & Death'
                          }
                      ]
                  },
                  {
                      id: 'visiting-graves',
                      name: 'Visiting Graves',
                      description: 'Supplications when visiting cemeteries',
                      category: 'Illness & Death',
                      duas: [
                          {
                              id: '12-14',
                              title: 'Greeting the Dead',
                              arabic: 'السَّلَامُ عَلَيْكُمْ دَارَ قَوْمٍ مُؤْمِنِينَ، وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَاحِقُونَ',
                              transliteration: 'As-salāmu ʿalaykum dāra qawmin mu\'minīn, wa innā in shā\' Allāhu bikum lāḥiqūn',
                              translation: 'Peace be upon you, dwelling place of believing people, and we, Allah willing, will join you.',
                              subSubCategory: 'Visiting Graves',
                              occasion: 'When visiting graves',
                              reference: 'Muslim',
                              repetitions: 1,
                              category: 'Illness & Death'
                          }
                      ]
                  }
              ]
          }
      ],
      category: ''
  }
];