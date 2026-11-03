export default function Menu() {

    return (

        <div style={{ marginTop: '20px', marginLeft: '10%', marginRight: '10%' }}>

            <button className="btn sm:hidden" popoverTarget="main-menu" > Menu </button>

            <div className="megamenu max-sm:megamenu-vertical p-2 border border-emerald-100 bg-emerald-50 rounded-box shadow-lg" id="main-menu" popover="auto">

                <span className="megamenu-active"></span>

                <button className="btn btn-ghost">
                    <a href="/">
                        Home
                    </a>
                </button>

            </div>

        </div>
    );
}