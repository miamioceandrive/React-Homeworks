import './CitySelector.css'

const citiesData = [
  {
    name: 'Токио',
    description:
      'Столица Японии, известная своими неоновыми огнями, многолюдностью и современной архитектурой.',
    imageUrl:
      'https://www.topmagazine.cz/wp-content/uploads/2021/06/tokio-1024x576.jpg',
    facts: [
      'Токио - самый населенный мегаполис в мире.',
      'Здесь расположена самая высокая башня в Японии - Токийская башня.',
      'В Токио проходят множество культурных событий и фестивалей.',
    ],
  },
  {
    name: 'Киото',
    description:
      'Город на острове Хонсю, известный своими многочисленными классическими буддийскими храмами, а также садами, императорскими дворцами, синтоистскими святилищами и традиционными деревянными домами.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg/960px-Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg',
    facts: [
      'В Киото насчитывается более 1600 буддийских храмов.',
      'Этот город был столицей Японии более тысячи лет.',
    ],
  },
  {
    name: 'Осака',
    description:
      'Город в центральной части острова Хонсю, известен своими современными достопримечательностями и активной ночной жизнью.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Osaka_Castle_03bs3200.jpg/960px-Osaka_Castle_03bs3200.jpg',
    facts: [
      'Осака известна своим замком, который играл ключевую роль в объединении Японии в XVI веке.',
      'Город является кулинарной столицей Японии.',
    ],
  },
  {
    name: 'Хоккайдо',
    description:
      'Самый северный остров Японии, известный своей природой, снежными фестивалями и уникальной культурой.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/140829_Ichiko_of_Shiretoko_Goko_Lakes_Hokkaido_Japan01s5.jpg/960px-140829_Ichiko_of_Shiretoko_Goko_Lakes_Hokkaido_Japan01s5.jpg',
    facts: [
      'Хоккайдо предлагает отличные условия для зимних видов спорта, особенно для лыжного спорта и сноубординга.',
      'Летом остров привлекает туристов своими цветущими лавандовыми полями.',
    ],
  },
  {
    name: 'Нагоя',
    description:
      'Город в центре Хонсю, известен своим отраслевым влиянием и историческими достопримечательностями.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Nagoya_Station_-_View_from_the_Main_Building_in_Nagoya_Campus_of_Aichi_University_2022-6-29.jpg/960px-Nagoya_Station_-_View_from_the_Main_Building_in_Nagoya_Campus_of_Aichi_University_2022-6-29.jpg',
    facts: [
      'Нагоя - один из важнейших промышленных городов Японии, центр автомобилестроения.',
      'Здесь находится известный Нагойский замок с позолоченными дельфинами на крыше.',
    ],
  },
]

function CitySelector({ onCityChange }) {
  const handleChange = (event) => {
    const city = citiesData.find((item) => item.name === event.target.value)
    onCityChange(city)
  }

  return (
    <form
      className="city-selector"
      onSubmit={(event) => event.preventDefault()}
    >
      <label className="city-selector__label" htmlFor="city">
        Выберите город
      </label>
      <select
        id="city"
        className="city-selector__select"
        defaultValue=""
        onChange={handleChange}
      >
        <option value="" disabled>
          Город не выбран
        </option>
        {citiesData.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>
    </form>
  )
}

export default CitySelector
