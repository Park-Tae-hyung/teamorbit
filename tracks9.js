// The tempo is for the original local instrumental. The length is for Suno.
export const tracks=[
 {"key":"mix900","suno":"14be7fdc-b546-48a7-b452-a3731cf50c19","url":"https://suno.com/song/14be7fdc-b546-48a7-b452-a3731cf50c19","title":"빛의 릴레이 A","bpm":127.5,"genre":"댄스 팝 · UK 개러지","ids":[91,523,401],"length":89.4},
 {"key":"mix901","suno":"1fa8e255-8d97-4bb2-923e-d08d6a823918","url":"https://suno.com/song/1fa8e255-8d97-4bb2-923e-d08d6a823918","title":"빛의 릴레이 B","bpm":120,"genre":"댄스 팝 · UK 개러지","ids":[402,124,503],"length":89.6},
 {"key":"mix902","suno":"a441284e-079e-429e-806e-87ce6d6def90","url":"https://suno.com/song/a441284e-079e-429e-806e-87ce6d6def90","title":"팝! 터지는 밤 A","bpm":130.7,"genre":"페스티벌 팝","ids":[521,522,109],"length":94.76},
 {"key":"mix903","suno":"32392a0d-1be5-41c0-8e04-6445636666b1","url":"https://suno.com/song/32392a0d-1be5-41c0-8e04-6445636666b1","title":"팝! 터지는 밤 B","bpm":132,"genre":"페스티벌 팝","ids":[524,531,511],"length":94.76},
 {"key":"mix904","suno":"ef94dd95-9053-488a-b491-f8aedbc26b0b","url":"https://suno.com/song/ef94dd95-9053-488a-b491-f8aedbc26b0b","title":"홈 코트 A","bpm":100,"genre":"힙합","ids":[513,108,85],"length":94.88},
 {"key":"mix905","suno":"18307fa5-5378-4994-92e6-faae9ea136ba","url":"https://suno.com/song/18307fa5-5378-4994-92e6-faae9ea136ba","title":"홈 코트 B","bpm":100,"genre":"힙합","ids":[110,45,88],"length":94.76},
 {"key":"mix906","suno":"aacf34d0-cb5e-4ae2-9081-5a93e04353f1","url":"https://suno.com/song/aacf34d0-cb5e-4ae2-9081-5a93e04353f1","title":"파도 주머니 A","bpm":107,"genre":"트로피컬 R&B","ids":[501,502,532],"length":94.76},
 {"key":"mix907","suno":"dbecae59-fe52-4fdc-be11-2974c7648f3d","url":"https://suno.com/song/dbecae59-fe52-4fdc-be11-2974c7648f3d","title":"파도 주머니 B","bpm":107.1,"genre":"트로피컬 R&B","ids":[504,75,514],"length":94.76},
 {"key":"mix908","suno":"f308b377-d96f-4038-bfd3-b68cbb26c485","url":"https://suno.com/song/f308b377-d96f-4038-bfd3-b68cbb26c485","title":"혜성 추월 A","bpm":172.1,"genre":"드럼 앤 베이스","ids":[533,74,113,83],"length":94.92},
 {"key":"mix909","suno":"8b43ccfa-ad0c-417b-8bd9-c631763b6e58","url":"https://suno.com/song/8b43ccfa-ad0c-417b-8bd9-c631763b6e58","title":"혜성 추월 B","bpm":175,"genre":"드럼 앤 베이스","ids":[403,71,534,112],"length":94.88},
 {"key":"mix910","suno":"44b65e8b-2e5f-41db-9d4a-3a146d215781","url":"https://suno.com/song/44b65e8b-2e5f-41db-9d4a-3a146d215781","title":"미끄러져도 A","bpm":117.7,"genre":"펑크 · R&B","ids":[525,100,84,90],"length":94.8},
 {"key":"mix911","suno":"b0a250af-d7ad-4948-b22e-fd9de8a91fd1","url":"https://suno.com/song/b0a250af-d7ad-4948-b22e-fd9de8a91fd1","title":"미끄러져도 B","bpm":118,"genre":"펑크 · R&B","ids":[120,126,512],"length":94.76}
]
export const songFor=id=>tracks.find(t=>t.ids.includes(+id))
export const trackFor=id=>songFor(id)?.key??tracks[0].key
export const titles=Object.fromEntries(tracks.map(t=>[t.key,t.title]))
