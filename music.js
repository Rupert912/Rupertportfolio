/* music.js — my music library on the Entertainment page.
   TO ADD A SONG: add one line to SONGS below, in this order:
     ["Song title", "Artist(s)", "genre key", "Spotify track ID", "Release year", popularity, favourite]
   - genre key: one of the keys in GENRES (metal, rock, edm, hardstyle, techno, bass, hiphop, pop, motivation, other)
   - Spotify track ID: the part after /track/ in a Spotify song link, before any "?".
     Leave it "" and the button searches Spotify for the song instead.
   - popularity: any number (0 is fine)   - favourite: 1 to show it under My favourites, 0 if not.
   GENRE IMAGES: save a picture as genre-metal.jpg, genre-edm.jpg ... next to this file (about 1200 x 400).
   Until a picture exists, the card shows its colours instead. */
const MUSIC = {
  playlist: "https://open.spotify.com/playlist/0Lp91nRUiiP4UTI3ya9iC2",
  genres: [
    {"k": "metal", "name": "Metal", "icon": "🤘", "c1": "#ff3b3b", "c2": "#5a0b0b", "img": "genre-metal.jpg"},
    {"k": "rock", "name": "Rock", "icon": "🎸", "c1": "#ff8a3d", "c2": "#4a1d05", "img": "genre-rock.jpg"},
    {"k": "edm", "name": "EDM", "icon": "🎛️", "c1": "#3d7bff", "c2": "#2b0a5c", "img": "genre-edm.jpg"},
    {"k": "hardstyle", "name": "Hardstyle", "icon": "⚡", "c1": "#ffd23d", "c2": "#5c3a00", "img": "genre-hardstyle.jpg"},
    {"k": "techno", "name": "Techno & Club", "icon": "💿", "c1": "#b04dff", "c2": "#1d0638", "img": "genre-techno.jpg"},
    {"k": "bass", "name": "Bass & Dubstep", "icon": "🔊", "c1": "#3dffb4", "c2": "#04382a", "img": "genre-bass.jpg"},
    {"k": "hiphop", "name": "Hip-Hop & Trap", "icon": "🎤", "c1": "#ff4dd2", "c2": "#3d0730", "img": "genre-hiphop.jpg"},
    {"k": "pop", "name": "Pop & Party", "icon": "🎉", "c1": "#ff77a8", "c2": "#4a0a2a", "img": "genre-pop.jpg"},
    {"k": "motivation", "name": "Motivation", "icon": "💪", "c1": "#26C7BE", "c2": "#063532", "img": "genre-motivation.jpg"},
    {"k": "other", "name": "Other / Mixed", "icon": "🎶", "c1": "#9aa7b4", "c2": "#1c2530", "img": "genre-other.jpg"}
  ],
  songs: [
    ["BOMB - VIP", "Rvmdon", "bass", "2Rf79QdDl5q6L8RqCvxuDA", "2025", 19, 0],
    ["CHAT TO ME", "Dack Janiels", "bass", "3rVn268gtCq7wQl6TonOEg", "2025", 14, 0],
    ["DIGITAL GLIZZY", "Finnuh", "bass", "0cqsP659f1BBu9dbD3JhTV", "2025", 35, 0],
    ["DRAPED UP", "Finnuh", "bass", "3T3vTl7hdlN7VUZl7i8ExL", "2025", 39, 0],
    ["FAKEOUT", "Tisoki", "bass", "6KfgzbNDaZdmXOqr660aGB", "2025", 43, 0],
    ["Lower", "Lumasi, ProbCause", "bass", "6EzgwfN2xUIPPglueEkTD8", "2024", 0, 0],
    ["Nympho", "Borgore", "bass", "41QEKSIHQh8YOZ9N9tQeLu", "2010", 0, 0],
    ["Open The Pit", "Crankdat, Juicy J", "bass", "1HComaUOXdl7jRuGB3KsVB", "2024", 52, 0],
    ["PRESSURE", "ISOxo", "bass", "4cLgLunbu42EMEkCN3ztO2", "2023", 36, 0],
    ["Shell Shocked (feat. Kill the Noise & Madsonik) - From \"Teenage Mutant Ninja Turtles\"", "Juicy J, Wiz Khalifa, Ty Dolla $ign, Kill The Noise, Madsonik", "bass", "7zBQRGpYImAdIZc97FNj3V", "2014", 65, 0],
    ["SOOTHSAYER", "Deathpact", "bass", "20HGVj6zb5CPf5ZnNt3KzL", "2022", 50, 0],
    ["Unicorn Zombie Apocalypse", "Borgore, Sikdope", "bass", "160CEXCpMmd6KDNcYBu80u", "2014", 54, 0],
    ["Wild Out", "Borgore, Waka Flocka Flame, Paige", "bass", "3Gqm4hMFa8QnuPvhNpiCxN", "2013", 30, 0],
    ["6th Gear (feat. Kstylis) - GTA Remix", "Alvaro, Diplo, Good Times Ahead, Kstylis", "edm", "3e8bMWK5bwzLuz7Bte8G9P", "2015", 12, 0],
    ["All the Things She Said", "Robin Schulz, Timmy Trumpet, KOPPY", "edm", "6FxRH7N7Q86i6aixaSYYzx", "2024", 72, 0],
    ["Animals - Radio Edit", "Martin Garrix", "edm", "4g6m1iaAsgdgDqgxGtvY0C", "2013", 69, 0],
    ["Anjuna", "Liquid Soul, Zyce, Solar Kid", "edm", "3LHCdEoFMgqaEGmMtAN3Hu", "2022", 20, 0],
    ["Bang Bang", "Panic City", "edm", "0PyRIEq7Q216gv4OQVXV1e", "2014", 16, 0],
    ["BASS DON'T LIE", "Blasterjaxx, Luciana", "edm", "2ptmmuBjaCXQr6zmdgf6Qg", "2024", 47, 0],
    ["Bassline Zombie", "Lockdown", "edm", "28MpcjdYQBQRs0VMOSCn9v", "2023", 27, 0],
    ["Big Beat - Extended Mix", "Carta", "edm", "5VZvIx5Pfd7BuOxTQf2L7V", "2021", 38, 0],
    ["Bumbershoot - Original Mix", "Kura", "edm", "5i6wd8oQ9ziS9aZsU9r3eU", "2013", 0, 0],
    ["Burn This Place Up", "Mike Emilio, James Wilson", "edm", "6NQP2LPbDZgv00WjYrYHEl", "2015", 0, 0],
    ["Cheap Thrills - Droplex & Slice N Dice Remix", "Naylo, Reecey Boi, wHispeRer, Droplex, Slice N Dice", "edm", "3omKTwkyKpnFoHlp4odXOZ", "2018", 0, 0],
    ["Chopped", "D'Angello & Francis, Revealed Recordings", "edm", "3bFjFcIsAXgTSW1XlyzF2e", "2024", 23, 0],
    ["Coast 2 Coast", "Aleye", "edm", "3KtIGzJX4L0d281u0YAhdx", "2025", 35, 0],
    ["Control Your Body - Hardwell Edit", "Nifra, 2 Unlimited, Hardwell", "edm", "3P5lcXWneuYWRtRFreb4Mv", "2024", 42, 0],
    ["Cyborg", "R3SPAWN", "edm", "1186hTxLXpMszLhNjM47LT", "2025", 8, 0],
    ["Derb - Jens O. & Spacekid Extended Mix", "Jens O., Spacekid, Barbaros", "edm", "0HgA7BoQpLhkFJ3froo5pu", "2019", 50, 0],
    ["DERBUS - Extended Mix", "AXMO, ZIGGY X, Derb", "edm", "4t2fGIaocSMQyd7tiw1L0S", "2024", 35, 0],
    ["Destination Paradise - Radio Version", "Nebulus", "edm", "1zqivvtSkBzGBw5FHjcTRC", "2004", 42, 0],
    ["Do You", "Vintage Culture", "edm", "59Omhh3MqpuvUXvVoRdiBH", "2025", 50, 0],
    ["Drift", "Ummet Ozcan", "edm", "40d3Gma09LoBTy9M2Edarq", "2025", 43, 0],
    ["Drift", "D3FAI, Kazden", "edm", "0ob252jBi7ztf0gCdcFelf", "2017", 14, 0],
    ["Esto Se Va a Descontrolar - DJ Bad3r Remix", "Dj Bad3r", "edm", "5QZHON2wZaCTG6vDNBhKR1", "2016", 1, 0],
    ["Eternal", "VINAI, Olly James", "edm", "4ywSs3wQa6U85OYS6qzX9A", "2023", 27, 0],
    ["Everbody - Original Mix", "Bentfly", "edm", "3HY5TIfoGrQrOkQ6kX3Vdf", "2015", 0, 0],
    ["F#CK THE DJ", "Blasterjaxx", "edm", "4S7ga0fgQ0Cblalhj4CdqY", "2024", 38, 0],
    ["Fantasy (Tricky Disco)", "W&W, Harris & Ford, TRIIIPL3 INC.", "edm", "7KxiqXmrEikGonyuxz50Qk", "2023", 62, 0],
    ["Fast Moving", "D'Angello & Francis", "edm", "2lMCEetyocuK0NW4hwReV6", "2024", 37, 0],
    ["Fearless - Lost Sky", "Caugarlion", "edm", "4mfIsHWdDTF1DJ2yPiUGDE", "2025", 0, 0],
    ["For Those About To Rave", "Timmy Trumpet, Scooter", "edm", "4LZZw5N1UziWws0hEPZwyu", "2023", 58, 0],
    ["Generic", "MAKJ", "edm", "59r4DHV4TdGfWCUzQUE2mb", "2014", 32, 0],
    ["Germany & Techno (feat. Krys Tha Sis)", "Mondello'G, Fabian Farell, Derb, Krys Tha Sis", "edm", "7b5Eu8Mp5uB4MPjT3Kh3WF", "2024", 0, 0],
    ["Get Down", "Steve Aoki, Blasterjaxx, Lil Jon", "edm", "4eIimnSW4vhd4Mljoqbaqx", "2025", 38, 0],
    ["Heart Attack", "Scooter, Blasterjaxx, CERES", "edm", "1i4T9wZQCQDzgPllYePboc", "2025", 43, 0],
    ["Heat It Up", "MOTi", "edm", "3PDwE0B4uppUJrVYGDkzmA", "2013", 9, 0],
    ["Hit Me with the Lights (Ton!c Remix)", "Doman, GOODING, Ton!c", "edm", "0xaiA9B9Wg2Yoz75dIwzpQ", "2012", 5, 0],
    ["I LIKE IT!", "Blasterjaxx, Salvyan", "edm", "35CYutcUenbFfg5UOGbWrT", "2026", 43, 0],
    ["Ininna Tora", "Timmy Trumpet, KSHMR, Mildenhaus", "edm", "2iQMxfQyEyypb0MCFYaLlE", "2022", 51, 0],
    ["Is It Beautiful? (A State of Trance 2025 TRANSFORMATION Anthem) [ASOT 1197]", "Armin van Buuren, Ben Hemsley, Lucy Pullin", "edm", "4QvPVgYgOpVPybzrhYs3HX", "2024", 7, 0],
    ["Khan Rising", "WUKONG, Moji", "edm", "48wryBporyU3XsaTBILzMe", "2024", 23, 0],
    ["Kukatu", "Ivan Gough, Jebu", "edm", "1D6950tU0oRYr72Gtb9DCg", "2013", 13, 0],
    ["Legion", "Blasterjaxx", "edm", "3NHVe5ZYMitXZx14MYkvin", "2020", 48, 0],
    ["Let's Get Raving", "Timmy Trumpet", "edm", "0P3OfKdNWsQqID2LgDJmDU", "2024", 48, 0],
    ["Man In Finance - Ryos Mix", "Girl On Couch, RYOS", "edm", "1fxQeJIXfDB62Rrpo9iiqT", "2024", 42, 0],
    ["Mind Control", "D'Angello & Francis, Lockdown", "edm", "24nc7gARkz2N5AZqKtrz23", "2022", 0, 0],
    ["MO BAMBA", "Reggio, LI4M", "edm", "7HYTDiKiozG6gqUFaRffsF", "2026", 48, 0],
    ["Move Your Body", "Dimitri Vegas & Like Mike, Timmy Trumpet, Sub Zero Project", "edm", "7wyv2NMXiktbhdvcFagS4G", "2025", 56, 0],
    ["My Company", "Will Sparks", "edm", "1tGOp6X4bMoQFoxKYlMZyG", "2021", 39, 0],
    ["No Sleeping", "Tensteps", "edm", "3gXeEyi8qpf6dP0uHSwDy9", "2024", 6, 0],
    ["Nothing Else Matters vs F*CKING SOCIETY - Hardwell Mashup", "Hardwell, Metallica", "edm", "107nvz0Fjnsq9O9g61myZ5", "2022", 54, 0],
    ["NRG", "Nifra", "edm", "0ntLuNmhFmUjcJXI62cck7", "2025", 44, 0],
    ["Obey The Code", "Nifra", "edm", "2Qc09yFsv8jlLH2lxBJMoM", "2026", 43, 0],
    ["Party Everyday", "AXMO", "edm", "2PVnAqyfcnCfYJFxULjOPA", "2023", 36, 0],
    ["Pitchin’", "Dada Life, Lockdown", "edm", "2iQpS9i4WVdj3Yi1h7dZBj", "2025", 40, 0],
    ["Poison", "AXMO, Groove Coverage, AKI-HIRO", "edm", "5IDVpgdDV2HYBfiClBgVy0", "2024", 62, 0],
    ["Propaganda - TJR & Nom De Strip Remix", "DJ Snake", "edm", "1X82c14ZLMF7FMSHsoZ7F5", "2016", 34, 0],
    ["Punk", "Bonka", "edm", "4fMwDyYfO3gCtLpw5ZZmZK", "2024", 15, 0],
    ["Ravers Of The Night - Extended Mix", "Lockdown, Nick Havsen, ALEJANDRO", "edm", "55iL54GML2kxvVCszMDW0C", "2023", 2, 0],
    ["Ready for the Rave", "Lockdown", "edm", "55hT5UgPy6fxz4ehquflxw", "2024", 3, 0],
    ["Renaissance", "DJ Kuba, Neitan, RAVEKINGS", "edm", "10uIWr3PXul5WzJBy1hskO", "2024", 62, 0],
    ["Revolution", "Hardwell, Timmy Trumpet, Maddix", "edm", "4YtVNUrDjKbdrpkreAaz17", "2023", 49, 0],
    ["Rhythm Is A Dancer", "Braaheim", "edm", "6GDJDe3I7yHq4rPDTfuJMj", "2022", 60, 0],
    ["Rockstars - Original", "Kodie, Mike Emilio", "edm", "73JUdKaJLUpHEiWiawixCz", "2015", 29, 0],
    ["Side2Side (feat. Kris Kiss)", "Bonka, DJ Junior (TW), Kris Kiss", "edm", "4fW6SaZcLGqorpZ8iORrNt", "2024", 13, 0],
    ["Smile - Original Mix", "Joker Inc", "edm", "4oDoe08YuxP2wbfjYCCoCd", "2013", 29, 0],
    ["Spirits", "Blasterjaxx, RIELL", "edm", "7gApd1GU1it6ZpTMU1Xa2T", "2023", 36, 0],
    ["Spirits - Extended Mix", "Blasterjaxx, RIELL", "edm", "3FlVgPQtMJw4zGc9YpMnCO", "2023", 7, 0],
    ["Spooky Scary Skeletons", "Bombs Away", "edm", "6O4JigLzateJbqb8G3VVTR", "2022", 0, 0],
    ["Squid Play (Player 456 Mix)", "Blasterjaxx, Cuebrick", "edm", "5Fj26NGOzBIlUHhmhFBmde", "2025", 37, 0],
    ["Survivor", "Blasterjaxx", "edm", "4nmDomuAvG6XqQxLPzwXDQ", "2025", 40, 0],
    ["System Overload", "DJ Roulette", "edm", "1GYkssIgeQZ4ntsbZEYtSl", "2022", 0, 0],
    ["Technology", "Dirty Signal", "edm", "5ZysOFQV3MycbPEDq7DtKU", "2025", 22, 0],
    ["Temptations", "Lockdown", "edm", "2ghUUibEkmNJJ1ok7YWhMX", "2023", 16, 0],
    ["The Drums - Original Mix", "Sonic One, twoloud", "edm", "3BUqIDNpEMyqr38nu0sMmf", "2017", 3, 0],
    ["The Last Circus 2018", "Mike Emilio, Modo", "edm", "0rwRtEI6BMRVbnyE3DJ9aI", "2018", 0, 0],
    ["The Night", "R3SPAWN, Lockdown, Ryan Spicer", "edm", "12VvtmB5EXsqDpnHASMnmA", "2024", 17, 0],
    ["The Oldskool", "Olly James", "edm", "7E6PttMltdug1odSoOUaLg", "2023", 22, 0],
    ["The Open Sphere - 2021 Remastered", "Vibrasphere", "edm", "0ttuQDpo2oNAxwGx8IBgdF", "2021", 7, 0],
    ["The Power Of Love", "Blasterjaxx", "edm", "6XW6hJhSEqp9Jev6UbcLTk", "2025", 59, 0],
    ["The Race", "Timmy Trumpet, Vini Vici, Sub Zero Project", "edm", "3cv2fSTYRr42WM90C9dswx", "2023", 38, 0],
    ["TiK ToK", "VINAI, JKRS, MetaBoy", "edm", "4Fh76hS27ZgzK0or8eP2qQ", "2024", 48, 0],
    ["Timebomb", "Blasterjaxx, Luciana", "edm", "7sNtDxDK8NtRP3jq3kb0qt", "2026", 40, 0],
    ["Tropicana", "Jaxx & Vega", "edm", "35uYXIauPyIvhZ8PVaVaBL", "2025", 32, 0],
    ["Us vs Me", "D'Angello & Francis", "edm", "0LBDldNqHpwkxNWNkl7kOI", "2025", 37, 0],
    ["Waiting", "Skyla Reeze", "edm", "47XXqygLeslGm9VI6T0aVq", "2026", 32, 0],
    ["Wake Me Up In Paris - Techno Version", "Anthony Keyrouz, Paradigm", "edm", "2kfrIIZDcZJo3z1TxdAZis", "2024", 46, 0],
    ["YEAH", "Dimitri Vegas & Like Mike, W&W, Marnik, Dimitri Vegas", "edm", "2qlqMa0e422LZyGw1J5for", "2025", 70, 0],
    ["Yessir", "VINNE, Bonka, RayRay", "edm", "5b1TxI5Cy5nAzbI6w6EMTO", "2024", 26, 0],
    ["Zantar", "M A E S T R O, NoTech", "edm", "01zChwTCiugPLbKQcVwTv9", "2016", 19, 0],
    ["Zombie", "Blasterjaxx, Bombs Away, Moji", "edm", "3PHik6ku45PRKQjgLFWZcF", "2025", 55, 0],
    ["Zombie - Ray Knox Remix Edit", "Andrew Spencer, The Vamprockerz", "edm", "5JEjYIN6mO1CKsNSKfHx7l", "2008", 44, 0],
    ["2003", "TNT, Technoboy, Tuneboy", "hardstyle", "0d2nwtK9mfFiVO8hkM5Xln", "2023", 71, 0],
    ["33 Max Verstappen", "Carte Blanq, Nils Van Zandt, Maxx Power", "hardstyle", "3Le2cSG9aqd6olak8UsZ3l", "2023", 43, 0],
    ["All I Ever Wanted", "Hard Lights, Zombic, Serzo", "hardstyle", "21deaXqPzYtLunigUjpZuB", "2023", 47, 0],
    ["ANNE KAFFEEKANNE - Harris & Ford Remix", "TIM PLVNK, Harris & Ford", "hardstyle", "4vREzZ6pOOsCxhHKy4hSRc", "2024", 43, 0],
    ["Bassdrum", "Scooter, FiNCH", "hardstyle", "6NacusQc55o1kWGp8z2IKA", "2021", 50, 0],
    ["Bubble Boy", "DJ Gollum, BIGMOO, AMBERLIND, D.T.E", "hardstyle", "17trLxX5KeHnMhFq182XMX", "2025", 26, 0],
    ["Do What I Wanna Do - Techno Mix", "LNY TNZ, Lil Jon", "hardstyle", "3CSjK5DxtBuqSTgtp3Qn64", "2024", 31, 0],
    ["FCK 2020", "Scooter", "hardstyle", "4Ny8XCYC4l6q1A5RRWfaBg", "2021", 47, 0],
    ["Get Busy", "Kalbo, The Cook", "hardstyle", "3QUchCYXdtofzl12cCGl0f", "2022", 7, 0],
    ["I'm a Raver - 2K14 Club Mix", "UK Maniax", "hardstyle", "7EV3mCsgXk1U2bEh6R5wxK", "2014", 21, 0],
    ["Jumping All Over The World", "Scooter", "hardstyle", "2qX8PeY9ITFPPjFeJkpC9H", "2025", 29, 0],
    ["Move Your Ass! - Noisecontrollers Remix", "Scooter, Noisecontrollers", "hardstyle", "1M834fSjzCKQTHvuCY1XHa", "2019", 34, 0],
    ["Numb - Aftershock Remix", "Harris & Ford, DJ Gollum, Aftershock", "hardstyle", "3npJiA8jl1eBs0nwxKlnVs", "2023", 42, 0],
    ["One Day", "Harris & Ford, Captain Curtis, Ava Silver", "hardstyle", "3z9DRLo5VolGPWO27Lapx5", "2024", 40, 0],
    ["Pretty Rave Girl - Rob IYF & Monster Remix", "S3RL, Rob IYF, Monster", "hardstyle", "5TY0jCSRkxOvZnpHjORUV3", "2024", 32, 0],
    ["Raveland", "Luca Testa, HITAK", "hardstyle", "3zWBFlrstceSvM8vmVk0NB", "2024", 0, 0],
    ["Techno Is Back", "Scooter, Harris & Ford", "hardstyle", "5VCi0XuLd9ejKOZEaV4Tvq", "2023", 51, 0],
    ["Welcome to the Club", "Harris & Ford, KYANU, DJ Gollum", "hardstyle", "6TvQn79IjdaQanfYK7ZDgo", "2023", 49, 0],
    ["Welcome To The Weekend", "Dr Phunk", "hardstyle", "16TlP5h8EAcM3umJfAV5jT", "2024", 31, 0],
    ["15th and the 1st (feat. YG Hootie)", "Gucci Mane, Waka Flocka Flame", "hiphop", "0b82wzkpWKBwOf18RFQBk1", "2011", 38, 0],
    ["50k", "YNG Martyr", "hiphop", "0xbReDSQvm20f1PKsos4bh", "2023", 56, 0],
    ["Alive (with Offset & 2 Chainz)", "Lil Jon, Offset, 2 Chainz", "hiphop", "7w8SYlPLA9bqj7vRHvYNDz", "2018", 58, 0],
    ["Beez In The Trap", "Nicki Minaj, 2 Chainz", "hiphop", "4It00tEYLwpjQtAhqnjCPC", "2012", 67, 0],
    ["Berserk_mov (Ultra Slowed)", "DepthCøde", "hiphop", "52uPsv9LzAwq8zeGKTtWda", "2025", 0, 0],
    ["Bodak Yellow", "Cardi B", "hiphop", "6KBYefIoo7KydImq1uUQlL", "2018", 77, 0],
    ["Body", "Megan Thee Stallion", "hiphop", "09DHGVIoGw2KvQYnTqGkPm", "2021", 39, 0],
    ["CHAMPAIN & VACAY", "Travis Scott, Don Toliver", "hiphop", "1097cG16gzkhlPgkUt6KA0", "2025", 64, 0],
    ["Chernobyl", "Unaverage Gang", "hiphop", "4yIDvJplo4AKk1ElUE2Hna", "2019", 47, 0],
    ["Crank That (Soulja Boy)", "Soulja Boy", "hiphop", "", "2007", 0, 0],
    ["Crazy Mind", "Trunk Bangers", "hiphop", "0mpuVL1zPpwe8fMftwGvLU", "2026", 27, 0],
    ["Da Blow", "Lil Jon & The East Side Boyz, Gangsta Boo", "hiphop", "3eW3brBXFNI992RsCy3cRo", "2004", 53, 0],
    ["Dead And Gone", "T.I., Justin Timberlake", "hiphop", "7IhsLJMqdxoo7YAZjaSMru", "2008", 78, 0],
    ["Deep In The Gutter", "Trunk Bangers", "hiphop", "0vJcbY5oLKM3Sc5R5Uxxeh", "2026", 13, 0],
    ["Dirty Hous' (Classic)", "Rohff - Big Ali", "hiphop", "7IXUBVJ5yemld8A2zHcvxr", "2007", 18, 0],
    ["Dumb Wit It", "A.JiZZLE", "hiphop", "3MNgXGfZpq63SYKFWxmr3z", "2017", 56, 0],
    ["Eyes and ears", "Slitherher, RXKNephew", "hiphop", "75LCsiay89kRjwTJfNSCJS", "2021", 20, 0],
    ["FEFE (feat. Nicki Minaj & Murda Beatz)", "6ix9ine, Nicki Minaj, Murda Beatz", "hiphop", "3mF8RtBmRj9evgQbqsUEK6", "2024", 37, 0],
    ["FLATLINE EM", "Tumaggz, VVS", "hiphop", "5JhKXNlPs1pYiRUXe9oiZw", "2025", 41, 0],
    ["For the Last Time", "$uicideboy$", "hiphop", "5m61GgCY2vUmDBlOCfNRX9", "2017", 75, 0],
    ["fragment - slowed", "slxughter", "hiphop", "3wynI4tCs1XMc4zlmG6pvu", "2025", 69, 0],
    ["Freek-A-Leek (feat. Twista & Jermaine Dupri) - Remix (Main Version)", "Petey Pablo, Twista, Jermaine Dupri", "hiphop", "3AJSlh00BZQyFmsvkOO8af", "2006", 40, 0],
    ["Get Up", "Lithe", "hiphop", "14jQipq7mtV2HCpdOQlHyE", "2025", 46, 0],
    ["Girls in the Hood", "Megan Thee Stallion", "hiphop", "6WbTTAGKrQtCQvmc5BuYfh", "2020", 61, 0],
    ["Go Hard, Go Home", "Body Head Bangerz, Roy Jones Jr., Choppa, Giz, Swellz", "hiphop", "0Cw5iiA8OHWIhuIIA8u8N5", "2004", 61, 0],
    ["HDMI", "BONES", "hiphop", "7I4ibsZgwuf46g0xHuTC8s", "2014", 70, 0],
    ["HeadBand (feat. 2 Chainz)", "B.o.B, 2 Chainz", "hiphop", "2LvRR121MWFmmEGkuV2vQP", "2013", 68, 0],
    ["Hello", "Cardi B", "hiphop", "0vomwE046WhibTBpGxqsyV", "2025", 31, 0],
    ["Hi Bich", "Bhad Bhabie", "hiphop", "3yjpv3Rk2gkHhfhgBjiUKS", "2018", 63, 0],
    ["Hold My Beer", "JamWayne", "hiphop", "2D4RIZrpLa955Jpq3KAE7O", "2024", 0, 0],
    ["Hot N*gga", "Bobby Shmurda", "hiphop", "6gK0tRpmvPiiYY8YHnbtpf", "2014", 48, 0],
    ["It's Goin' Down (feat. Nitti) - 2016 Remaster", "Yung Joc, NITTI", "hiphop", "3lusyYNYkmqLn3okpVMt1Q", "2016", 29, 0],
    ["Judgement Day", "Trunk Bangers", "hiphop", "2eIYDVsPYh3dUdD7AnC3vc", "2026", 8, 0],
    ["Like That", "Future, Metro Boomin, Kendrick Lamar", "hiphop", "2tudvzsrR56uom6smgOcSf", "2024", 82, 0],
    ["Money in the Bank (feat. Young Buck) - Remix", "Lil Scrappy, Young Buck", "hiphop", "2sdbfkGWR4yMNi0JDSC7lC", "2006", 27, 0],
    ["My Type", "Saweetie", "hiphop", "07PS59yN86myDbt3a9HOc5", "2021", 20, 0],
    ["My Type (feat. City Girls & Jhené Aiko) - Remix", "Saweetie, Jhené Aiko, City Girls", "hiphop", "5LTdRSQOg63EazLbKZbWn2", "2019", 64, 0],
    ["Night Crawler", "Aoimori", "hiphop", "7msIMTRttl7tNUVxOOldLL", "2025", 0, 0],
    ["No Problems - Remix", "JamWayne, Twista, 501Bryze", "hiphop", "7cpgOUP7QIK2L0Eevrsus1", "2025", 0, 0],
    ["Oh Yeah (Work) (feat. ) (Sean P. Of YoungBloodZ and E-40)", "Lil Scrappy, E-40, Sean Paul", "hiphop", "3cXiNqmx6NTaVvcZtG0aYh", "2006", 19, 0],
    ["Out of My Mind (feat. Nicki Minaj)", "B.o.B, Nicki Minaj", "hiphop", "2TJ5ei0GrErhEdAwWITbgd", "2012", 54, 0],
    ["Paparazzi", "Kim Dracula", "hiphop", "47enw9R1hdkfuxeSjoDQ0N", "2020", 63, 0],
    ["Peter (Feat. Tech N9ne)", "Token, Tech N9ne", "hiphop", "2MsQpKFnXJtQfm8D30DGuE", "2025", 37, 0],
    ["Pretty Boy Swag", "Soulja Boy", "hiphop", "1hj3N6xSlv0QIMUNLvxX6Q", "2010", 46, 0],
    ["Rack City", "Tyga", "hiphop", "7rPLYmabWMobWhoIqZe6rh", "2012", 73, 0],
    ["Ready", "JamWayne, Adam Calhoun", "hiphop", "1cFJ0am1GOr7GJpfepSRt0", "2024", 0, 0],
    ["ROOSTER", "Whethan, Waka Flocka Flame, Denzel Curry, BKTHERULA", "hiphop", "57TYQ3xAOxvKPTWFxTvZon", "2026", 50, 0],
    ["RUN!", "sKitz Kraven", "hiphop", "4TrzBoyripnIfQJe8XaDrZ", "2026", 43, 0],
    ["Sauce Boyz", "Cardi B", "hiphop", "5W8U3zV3xjeZL0gjKapWxZ", "2016", 34, 0],
    ["Throw It Up", "Lil Jon & The East Side Boyz, Pastor Troy", "hiphop", "0RGEQZt56cK8cxr2QdG4Ih", "2011", 44, 0],
    ["TOXIK - SLOWED", "N!GHTvisiøn", "hiphop", "6ScMvSSg8DhXpO7aO9A8zU", "2025", 31, 0],
    ["Walk It Out", "Unk", "hiphop", "4M07Hd9TdGSureHBgfGZtJ", "2012", 38, 0],
    ["YEAR OF THE RAT", "MUDRAT", "hiphop", "3gF64oRdu5O5m5Eucx4JY1", "2024", 42, 0],
    ["Zombie - feat. Tech N9ne & Brotha Lynch Hung", "E-40, Tech N9ne, Brotha Lynch Hung", "hiphop", "08yQRRz4xUUSK9gHgsPocT", "2012", 37, 0],
    ["Alone", "Falling In Reverse", "metal", "0ec00yFSgcl3xavTlPXTHu", "2013", 54, 0],
    ["AmEN! (feat. Lil Uzi Vert and Daryl Palumbo of Glassjaw)", "Bring Me The Horizon, Lil Uzi Vert, Daryl Palumbo, Glassjaw", "metal", "5viZ8CLipufc1Q1NXpMRNN", "2023", 55, 0],
    ["Animals", "Architects", "metal", "5ofoB8PFmocBXFBEWVb6Vz", "2021", 71, 0],
    ["ARTIFICIAL SUICIDE", "Bad Omens", "metal", "6P9W5oSyfRBONP1nUV4b2U", "2022", 68, 0],
    ["Begin The Sacrifice", "Fit For A King", "metal", "0KQFuMgcqqxDGpNvDePFTy", "2025", 59, 0],
    ["Best Day", "Electric Callboy, Sido", "metal", "6xrqktHyZEDvPJSEsxuwYz", "2015", 1, 0],
    ["Black Hole", "We Came As Romans, Caleb Shomo", "metal", "1g5Jqwo02PuitYfv19B6Jn", "2022", 67, 0],
    ["Broken Mirror", "Architects", "metal", "44TUJhvq8ZSoIO1AzpD6X7", "2025", 66, 0],
    ["Bullet With a Name", "Nonpoint", "metal", "50OsF8Rbv8VQS0WAP0uB3i", "2019", 64, 0],
    ["Calamity", "Annisokay", "metal", "2BhO5MD5myhWXL82di1W8v", "2023", 47, 0],
    ["Crimewave", "Terrorbyte", "metal", "17dFe2YZFVRMwJRRN0pZGD", "2021", 33, 0],
    ["Decades", "Motionless In White", "metal", "0FGJCIfldAfhKfeispTyL5", "2026", 59, 0],
    ["Dehumanized", "Bring Me The Horizon", "metal", "3UAd4S5WE0TTAXX7OoYwxj", "2026", 67, 0],
    ["Forgotten", "The Plot In You", "metal", "0ZZCltcOacjI1kY4BnVDjt", "2024", 62, 0],
    ["Get Your Shit Together", "Annisokay", "metal", "31RcxIY2Wiwd1U0dOZR2Mr", "2024", 35, 0],
    ["H.A.T.E.", "Any Given Day, Annisokay", "metal", "25hzkae9XQ9pzFJaQBqj11", "2024", 45, 0],
    ["HIGHER POWER", "FEVER 333", "metal", "7DgbryJIzvkjsXKhteGrKz", "2024", 22, 0],
    ["Hollywood Forever", "Hollywood Undead", "metal", "5CNopDW4B3IBlspdSmvjCh", "2024", 59, 0],
    ["Human", "Annisokay", "metal", "2DadCsA57rCAfroNC9Wqo5", "2023", 40, 0],
    ["I Don't Trust Tomorrow", "Bullet For My Valentine, Will Ramos, Lorna Shore", "metal", "3fJ7bg6WdnWEPfkmdFqqxk", "2026", 71, 0],
    ["I Want To Believe (feat. Dayseeker)", "In This Moment, Dayseeker", "metal", "0sM2Wl82HBAM0QsNyA0H8s", "2026", 60, 0],
    ["Last Resort - Reimagined", "Falling In Reverse", "metal", "2eW6dRMcZt7LIluGzicM9H", "2024", 64, 0],
    ["Like a Parasite", "Annisokay", "metal", "7AvbPuycvrwFgbcL3mUmie", "2021", 43, 0],
    ["Masterpiece", "Motionless In White", "metal", "", "", 0, 0],
    ["Modern Extinction", "Rome Music", "metal", "09ThToocwIPJGee78pkl4s", "2019", 37, 0],
    ["Naked", "Dead by April", "metal", "4Q9CDVu74bzpaFbcOmzydy", "2025", 39, 0],
    ["Necessary Evil (feat. Jonathan Davis)", "Motionless In White, Jonathan Davis", "metal", "6Rt9GlwZEDU0V3vhXrUNqJ", "2017", 59, 0],
    ["Never Enough", "Annisokay", "metal", "5YyBg6WxcZoLaImKH7g57m", "2024", 34, 0],
    ["Nightmare", "From Ashes to New", "metal", "5c3fIHmLHmL4iaqUuqBPHo", "2023", 57, 0],
    ["OMENS", "The Pretty Wild", "metal", "5FQqZgYp7psty3P37ZMMi6", "2025", 57, 0],
    ["Outcome", "Dead by April, Smash Into Pieces, Samuel Ericsson", "metal", "54Mdl7oXai0VZ3usuCxIPb", "2024", 41, 0],
    ["Plagued", "We Came As Romans", "metal", "6xC8tcFBMMjJIyfPw66lDF", "2022", 57, 0],
    ["Playing God (feat. Corey Taylor)", "Motionless In White, Corey Taylor", "metal", "3IsQw8cWSGNkBXgaKDclUK", "2026", 68, 0],
    ["Popular Monster", "Falling In Reverse", "metal", "4GssB27iJeqmfGxS94Tfij", "2019", 69, 0],
    ["R.I.P. (feat. Skylar Grey)", "Motionless In White, Skylar Grey", "metal", "7K4ecZsdvTQLPq6Coa6PMG", "2026", 73, 0],
    ["Rats", "Motionless In White", "metal", "0mDMySNeFk7O6DDslIcfPO", "2017", 54, 0],
    ["Ronald", "Falling In Reverse, Tech N9ne, Alex Terrible", "metal", "2eKoPnGnuHqIpfph45z44W", "2024", 68, 0],
    ["Seeing Red", "Architects", "metal", "65qBr6ToDUjTD1RiE1H4Gl", "2025", 69, 0],
    ["Shelter", "Fit For A King", "metal", "53ricdihmEjTUBtBGRWK5b", "2025", 55, 0],
    ["Shipwreck", "Letdown.", "metal", "1h5TnZne63IWNJIi0FP41D", "2023", 52, 0],
    ["SLEEP WHEN I’M DEAD", "Autumn Kings", "metal", "4ExLy31ilDb3T7xBCK46hG", "2024", 52, 0],
    ["sLeepwALkeR", "The Pretty Wild", "metal", "18ao7gOG21INdjT6OhYMz9", "2024", 1, 0],
    ["STFU", "Annisokay", "metal", "0X6WHH6WvXFTMmwWrsFeob", "2021", 52, 0],
    ["Still Waiting", "Electric Callboy, FRANK ZUMMO", "metal", "4omQCDK1Q3ypzkKHZmQaPt", "2025", 56, 0],
    ["Stitch", "Wage War", "metal", "0Pl5XX0MbdQ5E702GBhnUn", "2017", 62, 0],
    ["Temptation", "Imminence", "metal", "53QkoELbY2Vzzb4EMkFJOB", "2021", 57, 0],
    ["The Blame Game", "Annisokay", "metal", "4jC5w0J7lgQZtXTNAzTt8J", "2021", 28, 0],
    ["The Other Side", "Memphis May Fire", "metal", "0u8wRzaAaJkqpqrTYNn3bZ", "2025", 55, 0],
    ["The Overlook", "Wind Walkers", "metal", "2hMlViHwOIx8qyt49zyQ0K", "2023", 57, 0],
    ["The Tragedy", "Annisokay", "metal", "3pJQTOjzEPEkNGqrdThxpj", "2021", 41, 0],
    ["The Violence", "Asking Alexandria", "metal", "1mIjRWo3Wc1jZkqBoWeQoH", "2020", 53, 0],
    ["The World I Used To Know", "We Came As Romans", "metal", "3oxr2Va0XHoaDtKcAnOcid", "2015", 35, 0],
    ["Ultraviolet", "Annisokay", "metal", "4WQjkKYfMU5E6UI6WYzsok", "2023", 38, 0],
    ["WAKE UP", "The Browning", "metal", "1hDLxxxmR9YRhus03wZX7B", "2025", 25, 0],
    ["Washed Away", "Savage Hands", "metal", "5gfdqVFqkIqMXmbWvx8H01", "2020", 47, 0],
    ["Witness The End (feat. Chris Motionless)", "Fit For A King, Chris Motionless", "metal", "2519LCu3y6KSfvdtOwOigr", "2025", 49, 0],
    ["Words Are Worthless", "Sleep Theory", "metal", "1FwQ5seq3gFcqLAsIu8QpE", "2025", 70, 0],
    ["GIVE ME A REASON", "NF", "motivation", "2Nig1jX8uBu3LdSSUrm7Fp", "2025", 66, 0],
    ["Lights Go Down", "Bazanji", "motivation", "48KQyOEsDflKNbt4yq6HgY", "2017", 0, 0],
    ["Never Give Up", "NEFFEX", "motivation", "5Q6xgq6viDz9hrWiW1PoV7", "2018", 3, 0],
    ["Seeing All Red", "NEFFEX", "motivation", "2mLEcpLNYbPJ5IGdGv54dV", "2023", 37, 0],
    ["The Only Way Is Up", "APOC", "motivation", "3QKH9oDuT3k5S5JRsv13KN", "2024", 46, 0],
    ["The Search", "NF", "motivation", "2OKo7g3KfmCt3kyLvUAL0g", "2019", 70, 0],
    ["Watch Me", "NEFFEX", "motivation", "5AkSRtxz1I6kUOSALKAzgV", "2017", 15, 0],
    ["Burn Me Alive", "Crimson Vale", "other", "7v2i4U2rM9vgsdRV1eK675", "2025", 54, 0],
    ["Chase the night", "FazerleX", "other", "459RxO8uwYSl0czKskNZ48", "2026", 0, 0],
    ["Drift", "Kierra Luv", "other", "1MdL4HWhZRFsD7IYd8j6J0", "2026", 28, 0],
    ["Emptiness in You", "Silent Theory", "other", "7d5ueQeQjBylyQOsj4cSF8", "2024", 39, 0],
    ["Fly low", "LOVIXX", "other", "0ggeCmdIS5i4RGqupoh6cT", "2025", 48, 0],
    ["G-RAVE", "Jake Shore, Rockie Fresh, Cydnee with a C", "other", "4yvv5IojUQGVWBhl4OwffF", "2025", 50, 0],
    ["Golden Era", "0siris0fficial", "other", "0rGd3V6bV4HhTbY1TVxxjB", "2025", 1, 0],
    ["Just A Dream", "Spring Fever", "other", "5HzzX50DHXyoIQD8YKF1pA", "2022", 58, 0],
    ["Love Like War", "Serinx", "other", "0YHuN0vu0DNJ33V3tGzxbQ", "2025", 0, 0],
    ["Make A Bitch", "Maggesty", "other", "2zGATLJwVosL7ec3BRNXt6", "2025", 38, 0],
    ["NASTY!", "IMPXSTR", "other", "7sSkVHpF7EVGuGynDOnKOk", "2025", 0, 0],
    ["Shadows I Keep Within", "EfylipH", "other", "4PJlrEyChM7cFDsMsVuCjV", "2025", 57, 0],
    ["Shake That", "Gang Speed, Treetalk", "other", "47TOnN2ffRwsEvWsTZ6IaI", "2022", 1, 0],
    ["Static - Extended Mix", "Ronnie Vosper", "other", "2zy1caQCVvnNCU7XfPHWRR", "2026", 7, 0],
    ["This creazy time", "Petruzi weneh", "other", "5IaMmfmQwfQzNgbKaHsmjE", "2025", 0, 0],
    ["Untouchable", "Girard Street Garvey", "other", "2YhxJOO7WrE9WfxgemsBs1", "2022", 6, 0],
    ["Con Le Mani Al Cielo (feat. M¥SS KETA)", "Gabry Ponte, M¥SS KETA", "pop", "4Z7pfEOx6is8AIM2EVM3HL", "2024", 30, 0],
    ["DONTTRUSTME", "3OH!3", "pop", "5jzX4dWVQeBTtfBaXnMRt5", "2008", 77, 0],
    ["Felicità", "Gabry Ponte", "pop", "06SKj467iIGhfDjPSW2D19", "2018", 0, 0],
    ["Hotel Room Service", "Pitbull", "pop", "6Rb0ptOEjBjPPQUlQtQGbL", "2009", 83, 0],
    ["Mr. Vain Recall - Radio Edit", "Culture Beat", "pop", "2JjDgorBAd8Er6IS5Weyok", "2009", 67, 0],
    ["My Love", "Bagrol, David Tango", "pop", "4o0PSozl5PjL03iBRW5G7M", "2023", 24, 0],
    ["Outta Your Mind", "Lil Jon, LMFAO", "pop", "1Oenqmtbzt331Pgv0ODfS2", "2010", 59, 0],
    ["Shake Your Body - Ma.Bra. Mix", "Labelle, Maurizio Braccagni, Ma.Bra.", "pop", "5CzfuL3nup3pyCtDOgEJzo", "2003", 6, 0],
    ["Shots", "LMFAO, Lil Jon", "pop", "1V4jC0vJ5525lEF1bFgPX2", "2009", 75, 0],
    ["Turn Down for What", "DJ Snake, Lil Jon", "pop", "67awxiNHNyjMXhVgsHuIrs", "2013", 73, 0],
    ["Vamos A Bailar (El Techno)", "Gabry Ponte", "pop", "1iceRUuKOOZXG1G7TTxYzy", "2026", 48, 0],
    ["Where Them Girls At (feat. Nicki Minaj & Flo Rida)", "David Guetta, Flo Rida, Nicki Minaj", "pop", "7ks6AZmFcm3Y6PGGxGSmlB", "2012", 80, 0],
    ["Awake and Alive", "Skillet", "rock", "0KCr0VngtbPhpbngIIfiLW", "2009", 62, 0],
    ["Dying Light", "Micah Ariss", "rock", "5Kqq16dLYPsk1k4q3sGY83", "2023", 45, 0],
    ["Heroes Are Calling", "Smash Into Pieces", "rock", "0QOEWQEowuJUz7LRIe3F6b", "2024", 53, 0],
    ["Pretty on Top", "Bryce Savage", "rock", "3X3tAMHCWicSoxFUR2aFGz", "2026", 55, 0],
    ["Psycho In My Head", "Skillet", "rock", "1iz2f0zevj8H2lPVdWu4NG", "2023", 37, 0],
    ["Shapeshifter (feat. Styles of Beyond)", "Celldweller, Styles Of Beyond", "rock", "0lh9SN28AiSNGLZFz4KBF0", "2003", 61, 0],
    ["Six Feet Under", "Smash Into Pieces", "rock", "5DYCuzBPf13q0QZwQvjYzi", "2023", 52, 0],
    ["The Diary of Jane - Single Version", "Breaking Benjamin", "rock", "0faXHILILebCGnJBPU6KJJ", "2006", 81, 0],
    ["1, 2 Step", "BAYZY, Sanna Martinez", "techno", "0nRWEx0gmGChjB5m2SbF02", "2024", 50, 0],
    ["Bad Boy - GENESI Remix", "Linska, GENESI", "techno", "4MKqROsy64whz0A1YyCXGE", "2025", 51, 0],
    ["Bear", "Christopher Ladex", "techno", "1QBqBLucUE49pSr61vrsym", "2026", 55, 0],
    ["Black Widow", "Anika, DRØOM, HEroN", "techno", "42GZJaHfgwgsvDlBJdLxgF", "2026", 48, 0],
    ["Blue Pills", "Martin Books", "techno", "27rllOcbrhTKVT7JhfX0R8", "2025", 34, 0],
    ["Bolt of Zeus", "Oxylit", "techno", "0V20QzXC13FxAuZFRclHTu", "2024", 21, 0],
    ["Candy Shop", "Onur Ormen, Reaktive, TECHNO KING, Flyn Stoned", "techno", "6aSFpGesOm3c0zgoUMdD2R", "2024", 44, 0],
    ["Captain (Whistle) - Restricted Remix", "Nutcase22, Restricted", "techno", "0mxC69IUuMchPqUr0LWpgV", "2022", 19, 0],
    ["CHANGE IT", "Deborah de Luca, Valeria Mancini", "techno", "76XOrV2Zffi8F4iO7NrDLU", "2025", 6, 0],
    ["Cobra", "Mashmex", "techno", "6418n3JNJeFQZ1C4eTMyqY", "2024", 60, 0],
    ["Colors Of The Rainbow", "BEAUZ", "techno", "5ALzFD9BNabZAQrzN9rCYU", "2023", 42, 0],
    ["Creepin'", "TECHNO KING, HITAK", "techno", "4m8ouiRytN3TTaUQRdwjdy", "2023", 38, 0],
    ["Dark Horse", "HITAK, HARDSTYLE MAGE", "techno", "5Y2QWSGFHlInTTyvs2aXKA", "2024", 31, 0],
    ["ERROR", "Christopher Ladex", "techno", "7Jb1gGmcrrzBR7txiNyHPm", "2025", 43, 0],
    ["Eurodancer", "R3SPAWN, Poylow, Wolverave", "techno", "7ENTVVxPy0pGfaCWt5cqfl", "2024", 30, 0],
    ["Get Up", "Jose 2 Hype", "techno", "31bVM9a2pl3SjXyAOiAhGh", "2007", 0, 0],
    ["Get Your Ass Up", "Kevin D'Angello", "techno", "2hnd9MGih6X2rkUvTc0Rmt", "2024", 53, 0],
    ["Hare Ram", "Lilly Palmer", "techno", "1MxkZ4ybCA4ordKzbGRN2O", "2024", 47, 0],
    ["How Do You Do", "The Infamous", "techno", "3BlHcmJ9ii6OCweTceTPOf", "2025", 6, 0],
    ["Human Error", "Zombic, Danimal, Influencerz", "techno", "3OBRKvtaxmh64E15OgIuif", "2022", 0, 0],
    ["I Am Your Gummy Bear (The Gummy Bear Song)", "ROBIN WHITE, Carpoolboy, VolTrack", "techno", "2FWLhQ0RQuJJiszmRQogqu", "2025", 38, 0],
    ["Jetsetter", "Walker & Royce, Life on Planets", "techno", "1ngjPnoeRNLB922MFkFUjq", "2025", 34, 0],
    ["Lift Me Up", "TMPL", "techno", "0qOLpx9dAscV0VzwIVdDi3", "2023", 21, 0],
    ["Like This", "N4C, YuB", "techno", "6rvWRxq68NOLd0J5tycacG", "2026", 48, 0],
    ["Look Around", "Droplex, Steve C", "techno", "5lvPxcXBkFN0CJestX6Di8", "2022", 34, 0],
    ["Malice", "FanEOne", "techno", "4zInNASxgjWI8jivBbmXXo", "2020", 35, 0],
    ["Minimal", "Deborah de Luca", "techno", "333mKnEIccxUgOwQCCTPD8", "2021", 15, 0],
    ["Move It 2 The Drum", "Maddix", "techno", "6GJUsoUQG6fDz5yFyTyfxW", "2025", 58, 0],
    ["My Gasoline", "Maddix, Fēlēs", "techno", "6dyfsauAoa5qN0tj9JKamE", "2023", 63, 0],
    ["Numb", "NITTI", "techno", "4KqaqznKWEHQPed6LHSvP8", "2024", 30, 0],
    ["Pain in my Heart", "Schrotthagen", "techno", "2cxlyCk4NZZDDaq7TDcsSs", "2024", 65, 0],
    ["Rave Call (HELLO B!TCH)", "BEAUZ, Chris El Greco, CERES", "techno", "4F2zrADYSpWcMBhNcDXRl3", "2025", 49, 0],
    ["Raveship", "HBz, Neptunica, MEELA", "techno", "57xVxFJv0Y22f8PcygWsIx", "2023", 51, 0],
    ["right here - Techno", "CARA", "techno", "3lCaAj4srnRNOzOjq5iEol", "2025", 0, 0],
    ["She Is a Fucking Techno Girl", "Pash", "techno", "3GV3vmOaipvxNYkyr1Uedy", "2022", 39, 0],
    ["So Hï (VIP Mix)", "KREAM", "techno", "2E4ducuUkzT3utPrfElnUc", "2025", 35, 0],
    ["Step", "Deborah de Luca", "techno", "3gZPnG1dUaKQUOUBEfu36y", "2023", 7, 0],
    ["Sucker", "Nicolas Julian", "techno", "04A0Rm6cMA5J1r9f2WlVPO", "2024", 7, 0],
    ["Talk To Me", "Champion, Four Tet, Skrillex, Naisha", "techno", "6PpeV9uHMHbY2pYPvMwCDv", "2024", 47, 0],
    ["The Joker No Joke - LRNZ Human Rave Mix", "Alguien, LRNZ", "techno", "28l4r53bhrNO6pKtQMSSi8", "2019", 19, 0],
    ["The Void - Original Mix", "Kenneth Graham, Walter Chao", "techno", "3qQGrKfCvlmJ2WXVmTKjWz", "1999", 26, 0],
    ["This Is Sick", "Solid Groove", "techno", "3CrnLWOXJy4QTnPmcFxEOJ", "2006", 38, 0],
    ["This Is Whats Up - Original Mix", "Orgy", "techno", "4e9oc3SSNDJS2RRPq3tc1w", "2012", 0, 0],
    ["Tra Tra", "Gege", "techno", "0FcGAeHy6v2AtCUTJNBDzu", "2023", 39, 0],
    ["Transgender", "POLTERGST, Police In Paris, Staarz", "techno", "2pgfgEF6CWsrPFF8HB6Xra", "2024", 64, 0],
    ["WARNING", "Christopher Ladex", "techno", "0IfX9spq3fpSUIVN5PeRgg", "2026", 49, 0],
    ["Weekend", "Jordan Burns", "techno", "2JYFkjDG2Viz6bYdKjI9iX", "2022", 51, 0],
    ["Welcome To The Club", "HITAK, Fahjah", "techno", "7F7A4IDbLGKqiCMz2ihbKr", "2023", 3, 0],
    ["Whispers", "GREG 99", "techno", "3shstEV0fzPeSvby1ENMUs", "2025", 42, 0],
    ["Wild", "Deborah de Luca", "techno", "5Z1OpvU8xkJl3Sc2et5No6", "2023", 7, 0],
    ["XTC", "Dr.Sheppat", "techno", "5wpGUORkItUIR8HUtqgDpt", "2025", 37, 0],
    ["Your Mind - Original Mix", "Droplex", "techno", "5gulNmCrHS7OXhHvGtl161", "2019", 26, 0],
    ["Zombie (Techno)", "Besomorph, Zombic, NIKSTER", "techno", "3HMEM43hSlIIRTYLVyPDoq", "2023", 53, 0],
    ["Zombie (Techno)", "Hyper Kenzo", "techno", "76g3iV4hn5IpU8rzQgu2vd", "2023", 45, 0]
  ]
};

/* ---------- the library itself (no need to change anything below) ---------- */
(function () {
  "use strict";
  var root = document.getElementById("mlib");
  if (!root || typeof MUSIC === "undefined") return;
  var G = {}; MUSIC.genres.forEach(function (g) { G[g.k] = g; });
  var S = MUSIC.songs.map(function (r, i) { return { i: i, t: r[0], a: r[1], g: r[2], id: r[3], y: r[4] || "", p: +r[5] || 0, fav: !!r[6] }; });
  var st = { genre: null, q: "", sort: "az", view: "grid", open: null, pick: null };
  try { st.view = localStorage.getItem("mlibView") || "grid"; } catch (e) {}

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(s) { return s.id ? "https://open.spotify.com/track/" + s.id : "https://open.spotify.com/search/" + encodeURIComponent(s.t.replace(/\s*[-(].*$/, "") + " " + s.a.split(",")[0]); }
  function count(k) { return S.filter(function (s) { return s.g === k; }).length; }
  function sorted(list) {
    var l = list.slice(), by = { az: function (a, b) { return a.t.localeCompare(b.t); }, artist: function (a, b) { return a.a.localeCompare(b.a) || a.t.localeCompare(b.t); },
      new: function (a, b) { return (b.y || "0").localeCompare(a.y || "0") || a.t.localeCompare(b.t); }, pop: function (a, b) { return b.p - a.p; } };
    return l.sort(by[st.sort]);
  }
  var SPOT = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M6.5 9.3c3.6-1.1 7.6-.8 10.9 1M7.2 12.4c3-.8 6.2-.5 8.9.9M7.9 15.3c2.3-.6 4.7-.4 6.8.7" stroke="#0d1318" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>';

  function row(s, n, showGenre) {
    var g = G[s.g] || G.other, isOpen = st.open === s.i;
    return '<div class="ml-row' + (isOpen ? " open" : "") + '"><span class="ml-n">' + n + '</span><span class="ml-t"><b>' + esc(s.t) + "</b><small>" + esc(s.a) + (s.y ? " · " + esc(s.y) : "") + "</small></span>" +
      (showGenre ? '<span class="ml-tag" style="--c1:' + g.c1 + '">' + esc(g.name) + "</span>" : "") +
      (s.id ? '<button type="button" class="ml-play" data-play="' + s.i + '" aria-expanded="' + isOpen + '" aria-label="' + (isOpen ? "Close player for " : "Play a preview of ") + esc(s.t) + '">' + (isOpen ? "✕" : "▶") + "</button>" : "") +
      '<a class="ml-spot" href="' + link(s) + '" target="_blank" rel="noopener" aria-label="Open ' + esc(s.t) + ' in Spotify (new tab)">' + SPOT + "<span>" + (s.id ? "Spotify" : "Find") + "</span></a>" +
      (isOpen ? '<iframe class="ml-embed" title="Spotify player: ' + esc(s.t) + '" src="https://open.spotify.com/embed/track/' + s.id + '?theme=0" height="80" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>' : "") + "</div>";
  }
  function list(items, showGenre) { return items.length ? '<div class="ml-list">' + items.map(function (s, i) { return row(s, i + 1, showGenre); }).join("") + "</div>" : '<p class="ml-empty">No songs match your search.</p>'; }

  function draw() {
    var h = '<div class="ml-head"><div class="ml-title"><span class="ml-logo" aria-hidden="true">🎧</span><div><h3>Music Library</h3><p>My favourite tracks, sorted by genre. Every song opens in Spotify.</p></div></div>' +
      '<div class="ml-stats"><div class="ml-stat"><b>' + MUSIC.genres.filter(function (g) { return count(g.k); }).length + "</b><span>Genres</span></div><div class=\"ml-stat\"><b>" + S.length + '</b><span>Songs</span></div>' +
      '<a class="ml-stat ml-act" href="' + MUSIC.playlist + '" target="_blank" rel="noopener">' + SPOT + "<span>Play all</span></a>" +
      '<button type="button" class="ml-stat ml-act" data-random>🔀<span>Random</span></button></div></div>' +
      '<div class="ml-tools"><label class="ml-search"><span aria-hidden="true">🔍</span><input type="search" id="mlQ" placeholder="Search songs, artists or genres…" value="' + esc(st.q) + '" aria-label="Search songs"></label>' +
      '<label class="ml-sort">Sort <select id="mlSort" aria-label="Sort songs"><option value="az">A – Z</option><option value="artist">Artist</option><option value="new">Newest</option><option value="pop">Most popular</option></select></label>' +
      '<div class="ml-view" role="group" aria-label="Card layout"><button type="button" data-view="grid" aria-pressed="' + (st.view === "grid") + '" aria-label="Grid">▦</button><button type="button" data-view="rows" aria-pressed="' + (st.view === "rows") + '" aria-label="List">☰</button></div></div>';
    if (st.pick !== null) { var p = S[st.pick]; h += '<div class="ml-pick"><span>🔀 Random pick</span>' + row(p, "★", true) + "</div>"; }
    var q = st.q.trim().toLowerCase();
    if (q) {
      var hits = sorted(S.filter(function (s) { return (s.t + " " + s.a + " " + (G[s.g] || G.other).name).toLowerCase().indexOf(q) > -1; }));
      h += '<div class="ml-sec"><div class="ml-sec-h"><b>' + hits.length + " result" + (hits.length === 1 ? "" : "s") + " for “" + esc(st.q) + "”</b></div>" + list(hits, true) + "</div>";
    } else if (st.genre) {
      var g = G[st.genre], items = sorted(S.filter(function (s) { return s.g === st.genre; }));
      h += '<div class="ml-sec"><div class="ml-gh" style="--c1:' + g.c1 + ";--c2:" + g.c2 + ";--img:url('" + g.img + "')\"><button type=\"button\" class=\"ml-back\" data-back>‹ All genres</button><span class=\"ml-gi\" aria-hidden=\"true\">" + g.icon + "</span><div><h4>" + esc(g.name) + "</h4><span>" + items.length + " songs</span></div></div>" + list(items, false) + "</div>";
    } else {
      h += '<div class="ml-genres ' + st.view + '">' + MUSIC.genres.filter(function (g) { return count(g.k); }).map(function (g) {
        return '<button type="button" class="ml-g" data-genre="' + g.k + '" style="--c1:' + g.c1 + ";--c2:" + g.c2 + ";--img:url('" + g.img + "')\"><span class=\"ml-ban\"></span><span class=\"ml-gb\"><span class=\"ml-gi\" aria-hidden=\"true\">" + g.icon + "</span><span class=\"ml-gt\"><b>" + esc(g.name) + "</b><small>" + count(g.k) + " songs</small></span><span class=\"ml-chev\" aria-hidden=\"true\">›</span></span></button>";
      }).join("") + "</div>";
      var newest = S.slice().sort(function (a, b) { return (b.y || "0").localeCompare(a.y || "0"); }).slice(0, 5);
      var favs = S.filter(function (s) { return s.fav; }), top = S.slice().sort(function (a, b) { return b.p - a.p; }).slice(0, 5);
      h += '<div class="ml-duo"><div class="ml-sec"><div class="ml-sec-h"><b>🆕 Newest releases</b></div>' + list(newest, true) + "</div>" +
        '<div class="ml-sec"><div class="ml-sec-h"><b>' + (favs.length ? "❤️ My favourites" : "🔥 Most popular") + "</b></div>" + list(favs.length ? favs.slice(0, 8) : top, true) + "</div></div>";
    }
    root.innerHTML = h;
    root.querySelector("#mlSort").value = st.sort;
  }

  root.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t || !root.contains(t)) return;
    if (t.dataset.genre) { st.genre = t.dataset.genre; st.open = null; draw(); root.scrollIntoView({ block: "start", behavior: "smooth" }); }
    else if (t.hasAttribute("data-back")) { st.genre = null; st.open = null; draw(); }
    else if (t.dataset.play) { var i = +t.dataset.play; st.open = st.open === i ? null : i; draw(); }
    else if (t.hasAttribute("data-random")) { var withId = S.filter(function (s) { return s.id; }); st.pick = withId[Math.floor(Math.random() * withId.length)].i; st.open = st.pick; draw(); }
    else if (t.dataset.view) { st.view = t.dataset.view; try { localStorage.setItem("mlibView", st.view); } catch (err) {} draw(); }
  });
  root.addEventListener("input", function (e) {
    if (e.target.id === "mlQ") { st.q = e.target.value; st.open = null; var pos = e.target.selectionStart; draw(); var q = root.querySelector("#mlQ"); q.focus(); q.setSelectionRange(pos, pos); }
  });
  root.addEventListener("change", function (e) { if (e.target.id === "mlSort") { st.sort = e.target.value; draw(); } });
  draw();
})();
