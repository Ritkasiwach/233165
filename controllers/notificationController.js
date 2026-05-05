const { fetchData } = require("../utils/api");
function getPriority(n) {
    const weights = {
        Placement: 10,
        Result: 8,
        Event: 5
    };

    const base = weights[n.type] || 1;


    const timeFactor = new Date(n.timestamp).getTime() / 1e10;

    return base + timeFactor;
}

exports.getTopNotifications = async (req, res) => {
    try {
        const data = await fetchData(
            "http://20.244.56.144/evaluation-service/notifications"
        );



        const vehicles = vehiclesRes.vehicles;


        vehicles.sort((a, b) => {
            return (b.impact / b.duration) - (a.impact / a.duration);
        });

        let maxTime = 100;
        let used = 0;
        let selected = [];

        for (let v of vehicles) {
            if (used + v.duration <= maxTime) {
                selected.push(v);
                used += v.duration;
            }
        }

        res.json({
            success: true,
            selectedVehicles: selected,
            totalTimeUsed: used
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};