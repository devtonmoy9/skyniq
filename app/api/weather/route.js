export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  const API_KEY = process.env.OPENWEATHER_API_KEY;

  if (!API_KEY) {
    return Response.json({ error: "API key missing" }, { status: 500 });
  }

  try {
    // Current weather
    const currentRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
    );
    const current = await currentRes.json();

    // 7-day forecast (every 3 hours)
    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`,
    );
    const forecast = await forecastRes.json();

    return Response.json({ current, forecast });
  } catch (error) {
    return Response.json({ error: "Failed to fetch weather" }, { status: 500 });
  }
}
