const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

/* GET travel view. */
const travel = async (req, res) => {
  await fetch(tripsEndpoint, options)
    .then(response => response.json())
    .then(json => {
      if (!Array.isArray(json)) {
        res.render('travel', {
          title: 'Travlr Getaways',
          trips: [],
          message: 'API lookup error'
        });
      } else if (!json.length) {
        res.render('travel', {
          title: 'Travlr Getaways',
          trips: [],
          message: 'No trips exist in database'
        });
      } else {
        res.render('travel', {
          title: 'Travlr Getaways',
          trips: json
        });
      }
    })
    .catch(err => res.status(500).send(err.message));
};

module.exports = {
  travel
};