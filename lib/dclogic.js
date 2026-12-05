import React from 'react';

// Équivalent de la classe DCLogic du canevas de design :
// une page = un composant React à état, dont le gabarit reçoit les valeurs de renderVals().
export default class DCLogic extends React.Component {
  renderVals() { return {}; }
  render() { return this.template(this.renderVals() || {}); }
}
