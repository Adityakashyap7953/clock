function updateClock() {
  const now = new Date();
  
  const hr = now.getHours();
  const min = now.getMinutes();
  const sec = now.getSeconds();


  const hourDeg = 30 * hr + min / 2;
  const minuteDeg = 6 * min;
  const secondDeg = 6 * sec;

  document.getElementById('hour').style.transform = `rotate(${hourDeg}deg)`;
  document.getElementById('minute').style.transform = `rotate(${minuteDeg}deg)`;
  document.getElementById('second').style.transform = `rotate(${secondDeg}deg)`;

  document.getElementById('hour').style.transform = `rotate(${hourDeg}deg)`;
  document.getElementById('minute').style.transform = `rotate(${minuteDeg}deg)`;
  document.getElementById('second').style.transform = `rotate(${secondDeg}deg)`;

  // Update box values
  document.getElementById('hourText').textContent = `${String(hr).padStart(2,'0')} :`;
  document.getElementById('minuteText').textContent = `${String(min).padStart(2,'0')} :`;
  document.getElementById('secondText').textContent = ` ${String(sec).padStart(2, '0')}`;
}

setInterval(updateClock, 1000);
updateClock(); // initial call

