// Get portfolio information
export const getPortfolio = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Portfolio information fetched successfully",
        data: {
            name: "Anit Shrestha",
            role: "Full Stack Developer",
        },
    });
};