const loadLessons = () =>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json())
    .then(data => displayLessons(data.data))
}

const manageSpinner = status => {
    if(status === true){
        document.getElementById('spinner').classList.remove('hidden');
        document.getElementById('word-container').classList.add('hidden');
    }
    else{
        document.getElementById('spinner').classList.add('hidden');
        document.getElementById('word-container').classList.remove('hidden');
    }
}

const removeActive = () => {
    const lessonBtns = document.querySelectorAll('.lesson-btn');
    for(const btn of lessonBtns){
        btn.classList.remove('active');
    }
}

const loadLevelWord = id =>{
    manageSpinner(true);
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then(res => res.json())
    .then(data =>{
        removeActive();
        const clickedBtn = document.getElementById(`lesson-btn-${id}`);
        // console.log(clickedBtn);
        clickedBtn.classList.add('active');
         displayLevelWord(data.data)
    })
}

const loadWordDetail = async(id) => {
   const res= await fetch(`https://openapi.programming-hero.com/api/word/${id}`);
   const data = await res.json();
   displayWordDetails(data.data);
}

const displayWordDetails = word => {
    console.log(word);
    const detailsContainer = document.getElementById('details-container');
    detailsContainer.innerHTML =`
    <h2 class="text-3xl font-bold">${word.word} (<i class="fa-solid fa-microphone"></i> :${word.pronunciation})</h2>
    <p class="font-semibold text-2xl">Meaning</p>
    <p class="font-semibold font-bangla">${word.meaning}</p>
    <p class="font-semibold text-2xl">Example</p>
    <p>${word.sentence}</p>
    <p class="font-bangla text-2xl">সমার্থক শব্দ গুলো</p>
    <div class="flex gap-6 flex-wrap">
        ${word.synonyms.map(synonym => `<span>${synonym}</span>`).join('')}
    </div>
    `;
    document.getElementById('word_modal').showModal();
}


function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}


const displayLevelWord = words => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = "";

    if(words.length == 0){
        wordContainer.innerHTML =`
        <div class="flex flex-col justify-center items-center col-span-full space-y-6">
            <img src="./assets/alert-error.png" alt="Empty Lesson"></img>
            <p class="font-bangla text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bangla text-4xl font-bold">নেক্সট Lesson এ যান</h2>
        </div>
        `;
        manageSpinner(false);
        return;
    }

    words.forEach(word => {
        // console.log(word);
        const card = document.createElement('div');
        card.innerHTML =`
        <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
            <h2 class="font-bold text-2xl">${word.word ? word.word: "শব্দ পাওয়া যায় নি"} </h2>
            <p class="font-semibold">Meaning/Pronounciation</p>
            <div class="text-2xl font-bangla">"${word.meaning ? word.meaning: "অর্থ পাওয়া যায় নি"}/${word.pronunciation ? word.pronunciation: "উচ্চারণ পাওয়া যায় নি"}"</div>
            <div class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>              
            </div>
        </div>
        `;
        wordContainer.appendChild(card);
    })
    manageSpinner(false);
}

const displayLessons = lessons =>{
   const levelContainer = document.getElementById('level-container');
   levelContainer.innerHTML = "";
    lessons.forEach(lesson =>{
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-bookmark"></i> Lesson- 
           ${lesson.level_no}
           </button>
        `;
        levelContainer.appendChild(btnDiv);
   });
}

loadLessons();


document.getElementById('btn-search').addEventListener('click', () =>{
 removeActive();
 const searchInput = document.getElementById('input-search');
 const searchValue = searchInput.value.trim().toLowerCase();

 fetch("https://openapi.programming-hero.com/api/words/all")
 .then(res => res.json())
 .then(data =>{
    const allWords = data.data;
    const matchedWord = allWords.filter(word => word.word.toLowerCase().includes(searchValue));
    displayLevelWord(matchedWord);
    searchInput.value = "";
 });

})