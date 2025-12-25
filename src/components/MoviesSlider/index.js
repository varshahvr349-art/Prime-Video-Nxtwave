// Write your code here

import Slider from 'react-slick'

import MoviItem from '../MovieItem'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const MoviesSlider = props => {
  const {moviesList} = props
  const settings = {
    dots: true,
    slidesToShow: 4,
    slidesToScroll: 1,
  }

  const actionMovies = moviesList.filter(
    eachMovie => eachMovie.categoryId === 'ACTION',
  )

  const comedyMovies = moviesList.filter(
    eachMovie => eachMovie.categoryId === 'COMEDY',
  )

  const renderSlider = movies => {
    return (
      <div
        style={{
          height: '20vh',
          margin: '20px',
          width: '300%',
        }}
      >
        <Slider {...settings}>
          {movies.map(each => (
            <div>
              <MoviItem key={each.id} movieDetails={each} />
            </div>
          ))}
        </Slider>
      </div>
    )
  }

  return (
    <div>
      <h1 style={{color: 'white'}}>Action Movies</h1>
      {renderSlider(actionMovies)}

      <h1 style={{color: 'white'}}>Comedy Movies</h1>
      {renderSlider(comedyMovies)}
    </div>
  )
}

export default MoviesSlider
