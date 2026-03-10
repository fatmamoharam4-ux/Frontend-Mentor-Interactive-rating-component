const ratingBtns = document.querySelectorAll('.rating-list button');
const submitBtn = document.querySelector('.submit-btn'); 
const ratingState = document.querySelector('.card:first-child'); 
const thankYouState = document.getElementById('thank-you-state');
const selectedRatingText = document.getElementById('selected-rating');

let selectedRating = 0;

ratingBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    selectedRating = e.target.textContent;
    
  
    ratingBtns.forEach(b => b.classList.remove('active')); 
    btn.classList.add('active'); 
  });
});


submitBtn.addEventListener('click', () => {
  if (selectedRating !== 0) { 
    selectedRatingText.textContent = selectedRating; 
    ratingState.style.display = 'none';   
    thankYouState.style.display = 'flex';  
  } else {
    alert("Please select a rating first!");
  }
});