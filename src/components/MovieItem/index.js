import './index.css'

import Popup from 'reactjs-popup'

import 'reactjs-popup/dist/index.css'

import ReactPlayer from 'react-player'



const MovieItem = props => {
  const {movieDetails} = props
  const {thumbnailUrl, categoryId, videoUrl} = movieDetails

  return (
    <div>
      <Popup
        modal
        trigger={
          <li className="movie-item">
            <img src={thumbnailUrl} alt="thumbnail" className="thumbnailImg" />
          </li>
        }
      >
        {close => (
          <div className="popup-container" data-testid="popup">
            <button
              type="button"
              className="trigger-button"
              onClick={close}
              data-testid="closeButton"
            >
             close
            </button>

            <div className="video-container">
              <ReactPlayer url={videoUrl} />
            </div>
          </div>
        )}
      </Popup>
    </div>
  )
}

export default MovieItem
