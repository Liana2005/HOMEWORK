function pingFiveSeconds() {
  const intervalId = setInterval(() => {
    console.log("Ping");
  }, 1000);

  setTimeout(() => {
    clearInterval(intervalId);
    console.log("Ping");
  }, 5000);
}

pingFiveSeconds();
