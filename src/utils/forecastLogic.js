export const filterJanuaryWind = (data) => {
  return data.filter(
    (item) =>
      item.fuelType === "WIND" &&
      item.startTime.startsWith("2024-01")
  );
};

export const mergeActualForecast = (
  actual,
  forecast,
  horizon
) => {
  const map = {};

  actual.forEach((a) => {
    map[a.startTime] = {
      time: a.startTime,
      actual: a.generation,
    };
  });

  forecast.forEach((f) => {
    const target = new Date(f.startTime);
    const publish = new Date(f.publishTime);

    const diff =
      (target - publish) / (1000 * 60 * 60);

    if (diff >= horizon) {
      if (map[f.startTime]) {
        map[f.startTime].forecast = f.generation;
      }
    }
  });

  return Object.values(map);
};