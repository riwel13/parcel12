
    const targetDateEl = new Date("September 13, 2026");


    

    const dayEl = document.querySelector('[data-value="days"]');
    const hoursEl = document.querySelector('[data-value="hours"]');
    const minsEl = document.querySelector('[data-value="mins"]');
    const secsEl = document.querySelector('[data-value="secs"]');

    const myTimer = setInterval(() => {
      const currentDate = new Date();
      const time = targetDateEl - currentDate;
      if (time <= 0) {
        clearInterval(myTimer)
        return
      }



      const days = Math.floor(time / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((time % (1000 * 60)) / 1000);

      dayEl.textContent = days
      hoursEl.textContent = hours
      minsEl.textContent = mins
      secsEl.textContent = secs

      



    }, 1000);


// const currentDate = new Date();
// console.log(currentDate);




