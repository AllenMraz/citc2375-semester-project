export default function ItemCard({item, isFavorite, onToggleFavorite}){
            
            return(<div className="game-card">
                <h3>{item.name}</h3>
                <img src={`images/${item.image}`} alt={item.name} className="game-image" />
                <p><strong>Genre:</strong> {item.genre}</p>
                <p><strong>Description:</strong> {item.description}</p>
                <p><strong>Platform:</strong> {item.platforms.join(", ")}</p>
                {item.steamLink !== "" && (
                    <div className="steam-link">
                        <strong>Links:</strong> {item.steamLink && <a href={item.steamLink} target="_blank" rel="noopener noreferrer">Steam</a>}
                    </div>
                )}
                {item.xboxLink !== "" && (
                    <div className="xbox-link">
                        {item.xboxLink && <a href={item.xboxLink} target="_blank" rel="noopener noreferrer">Xbox</a>}
                    </div>
                )}
                {item.playStationLink !== "" && (
                    <div className="playstation-link">
                        {item.playStationLink && <a href={item.playStationLink} target="_blank" rel="noopener noreferrer">PlayStation</a>}
                    </div>
                )}
                {item.switchLink !== "" && (
                    <div className="switch-link">
                        {item.switchLink && <a href={item.switchLink} target="_blank" rel="noopener noreferrer">Switch</a>}
                    </div>
                )}
                <button type="button" className="btn favorite-btn" aria-pressed={isFavorite} onClick={() => onToggleFavorite(item.id)}>
                    {isFavorite ? "★ Favorite" : "☆ Add to favorites"}
                </button>
            </div>);
}