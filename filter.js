//정보 셋팅 [DB대신 json파일 임시 생성]
let arryPoster = [
  { name: "정서윤", item: "001" },
  { name: "김소윤", item: "001" },
  { name: "김예선", item: "001" },
  { name: "이채란", item: "002" },
  { name: "김민경", item: "002" },
  { name: "김사랑", item: "002" },
  { name: "구해민", item: "003" },
  { name: "성지현", item: "003" },
  { name: "송현아", item: "003" },
  { name: "황유상", item: "004" },
  { name: "강연수", item: "004" },
  { name: "김미소", item: "004" },
  { name: "김예진", item: "005" },
  { name: "우혜린", item: "005" },
  { name: "한지혜", item: "005" },
  { name: "이윤서", item: "006" },
  { name: "백서윤", item: "006" },
  { name: "한채민", item: "006" },
  { name: "전혜원", item: "007" },
  { name: "김시은", item: "008" },
  { name: "반은지", item: "009" },
  { name: "이예은", item: "009" },
  { name: "노은서", item: "009" },
  { name: "김유정", item: "010" },
  { name: "박서연", item: "010" },
  { name: "김자영", item: "011" },
  { name: "김주연", item: "011" },
  { name: "박세은", item: "011" },
  { name: "박정현", item: "012" },
  { name: "김유진", item: "012" },
  { name: "배영서", item: "012" },
  { name: "김예진", item: "013" },
  { name: "오나현", item: "013" },
  { name: "이서진", item: "014" },
  { name: "허지연", item: "014" },
  { name: "김한나", item: "014" },
  { name: "김은빈", item: "014" },
  { name: "송윤아", item: "014" },
  { name: "김민지", item: "015" },
  { name: "서예린", item: "015" },
  { name: "이정미", item: "015" },
  { name: "이세린", item: "016" },
  { name: "이성주", item: "016" },
  { name: "임채연", item: "016" },
  { name: "김승이", item: "017" },
  { name: "김민영", item: "017" },
  { name: "왕예린", item: "017" },
];

//배열 담을 배열
let showingArry = [];

// 배열 섞기 함수
const shuffleArray = (array) => {
  for (var i = 0; i < array.length; i++) {
    var j = Math.floor(Math.random() * (i + 1));
    const temp = array[i]; //빈 곳에  배열i를 저장
    array[i] = array[j]; //배열 j를 배열 i에 저장
    array[j] = temp; //상수 x를 배열 j에 저장
  }
  return array;
};

for (let i = 0; i < arryPoster.length; i++) {
  let posters = `<div class="itemBox" data-item="${arryPoster[i].item}">
    <img src="./img/${arryPoster[i].name}.jpg" alt="${arryPoster[i].name}">
      <div class="overlay">
          <div class="text">${arryPoster[i].name}</div>
      </div>
  </div>`;
  showingArry.push(posters);
  //console.log("ap-" + arryPoster);
}

shuffleArray(showingArry);

$(document).ready(function () {
  //섞은 배열을 출력하기
  $(".poster").append(showingArry);

  let list = $(".list");
  let itemBox = $(".itemBox");

  itemBox.on("click", function () {
    // 클릭한 포스터의 data-item 값("001" 등)과 같은 id의 모달을 연다
    const id = $(this).attr("data-item");
    const modal = document.getElementById(id);
    if (modal) modal.style.display = "block";
  });

  list.on("click", function () {
    list.removeClass("active");
    $(this).addClass("active");
    let dataFilter = $(this).attr("data-filter");
    //console.log(showingArry);

    itemBox.each(function () {
      $(this).addClass("hide");
      $(this).removeClass("active");
      if ($(this).attr("data-item") == dataFilter || dataFilter == "all") {
        $(this).addClass("active");
        $(this).removeClass("hide");
      }
    });
  });
});

// 모달 바깥(어두운 배경)을 클릭하면 닫기 — 모든 모달에 적용
window.onclick = function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
};
