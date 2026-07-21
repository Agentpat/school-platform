import "../../../styles/templates/modern/trust-stats.css";

const TrustStats = ({ school }) => {

    const stats = school?.stats || [];

    if (!stats.length) return null;

    return (

        <section className="trust-stats">

            <div className="trust-stats-container">

                {stats.map((stat, index) => (

                    <div
                        key={index}
                        className="trust-stat-card"
                    >

                        <h3>{stat.value}</h3>

                        <p>{stat.label}</p>

                    </div>

                ))}

            </div>

        </section>

    );

};

export default TrustStats;