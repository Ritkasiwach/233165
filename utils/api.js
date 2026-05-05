const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyaXRpa2FfMjMzMTY1QHNhaXRtLmFjLmluIiwiZXhwIjoxNzc3OTczNTA1LCJpYXQiOjE3Nzc5NzI2MDUsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJjMWIyNjY1Mi0wM2IxLTRlNmMtYTkyOS00ZjllNDMwNmRiYzkiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJyaXRpa2Egc2l3YWNoIiwic3ViIjoiNTIxOGVlNWQtYTBkMC00ZTM2LTgyNWEtODZkZTFmOTg3MTM1In0sImVtYWlsIjoicml0aWthXzIzMzE2NUBzYWl0bS5hYy5pbiIsIm5hbWUiOiJyaXRpa2Egc2l3YWNoIiwicm9sbE5vIjoiMjMzMTY1IiwiYWNjZXNzQ29kZSI6ImJka3pFSCIsImNsaWVudElEIjoiNTIxOGVlNWQtYTBkMC00ZTM2LTgyNWEtODZkZTFmOTg3MTM1IiwiY2xpZW50U2VjcmV0IjoiQldBaGF6UkhnYXdmZW1iVSJ9.3LqOA4bumOMy7cjbvx6FUF4MwsqPcgl5g0DIz3UtBw8";

async function fetchData(url) {
    try {
        console.log("Calling API:", url);

        const res = await fetch(url, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${TOKEN}`
            }
        });

        console.log("Status:", res.status);

        const data = await res.json();
        return data;

    } catch (error) {
        console.error("ERROR:", error.message);
        throw new Error("External API not reachable");
    }
}

module.exports = { fetchData };