// ===========================
//        DOM Structure
// ===========================
const displayCounter = document.querySelector('.counter-display');
const decrementButton = document.querySelector('.decrement-button');
const resetButton = document.querySelector('.reset-button');
const incrementButton = document.querySelector('.increment-button');
const highestCountDisplay = document.querySelector('.highest-count');
const totalClicksDisplay = document.querySelector('.total-clicks');

// ===========================
//           Variable
// ===========================
let currentNumber = 0;


displayCounter.textContent = currentNumber;

// ===========================
//       Statistics Variable
// ===========================
let stats = {
  highestCount: 0,
  totalClicks: 0
}

highestCountDisplay.textContent = stats.highestCount;

totalClicksDisplay.textContent = stats.totalClicks;

// ============================
//         Event Listners
// ============================

// Increment Event Listner
document.addEventListener('click', function(e){
  if (e.target.classList.contains('increment-button')){
    stats.totalClicks += 1;
    currentNumber += Number(e.target.dataset.digit);

    if (stats.highestCount > currentNumber){
      highestCountDisplay.textContent = stats.highestCount;
    } else{
      stats.highestCount = currentNumber;
    }
    

    displayCounter.textContent = currentNumber;

    totalClicksDisplay.textContent = stats.totalClicks;
    highestCountDisplay.textContent = stats.highestCount;
  };
});

// Decrement Event Listner
document.addEventListener('click', function(e){
  if (e.target.classList.contains('decrement-button')){
    stats.totalClicks += 1;
    currentNumber -= Number(e.target.dataset.digit);

    if(currentNumber <= 0){
      currentNumber = 0;
      displayCounter.textContent = `Can't go below ${currentNumber}`;
      console.log(`Can't go below ${currentNumber}`);
    } else{
     displayCounter.textContent = currentNumber;
    };

    totalClicksDisplay.textContent = stats.totalClicks;
    highestCountDisplay.textContent = stats.highestCount;
  };
});

// Reset Event Listner
document.addEventListener('click', function(e){
  if (e.target.classList.contains('reset-button')){
    currentNumber = 0;
    displayCounter.textContent = currentNumber;
    console.log('Reset button was clicked')
  };
});

// Reset Statistics Event Listner
document.addEventListener('click', function(e){
  if (e.target.classList.contains('reset-statistics-button')){
    stats.totalClicks = 0;
    stats.highestCount = 0;

    totalClicksDisplay.textContent = stats.totalClicks;
    highestCountDisplay.textContent = stats.highestCount;    
  }
});
