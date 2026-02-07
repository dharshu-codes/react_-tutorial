const e = React.createElement('div', { id: "parent" }, React.createElement('div', { id: "child" }, React.createElement('h1', { id: "heading" }, "Lets start react")))
console.log(e);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(e);