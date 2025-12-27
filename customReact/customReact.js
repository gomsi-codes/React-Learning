function customRender(reactElement, container) {
    /* const domElemenet = document.createElement(reactElement.type)
    domElemenet.innerHTML = reactElement.children
    domElemenet.setAttribute('href', reactElement.props.href)
    domElemenet.setAttribute('target', reactElement.props.target)
    container.appendChild(domElemenet); */
    const domElemenet = document.createElement(reactElement.type);
    domElemenet.innerHTML = reactElement.children;
    for (const prop in reactElement.props) {
        if(prop === "children") continue;
        domElemenet.setAttribute(prop, reactElement.props[prop]);
    }
    container.appendChild(domElemenet)
}


const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'click me to visit google'
}


const mainContainer = document.querySelector('#root');
customRender(reactElement, mainContainer)