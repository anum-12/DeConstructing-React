export function render(reactElement, rootElement) {
  function createDOMElement(reactElement) {
    if (!reactElement) return null
    if(typeof reactElement.type === 'function') {
    return createDOMElement(reactElement.type(reactElement.props))
    }
    if (Array.isArray(reactElement)) {
      return reactElement.map((el) => createDOMElement(el));
    }

    if (typeof reactElement === "string") {
      return document.createTextNode(reactElement);
    }

    const { type, props } = reactElement;
    const DOMElement = document.createElement(type);
   if(props ) {
     Object.entries(props).forEach(([key, value]) => {
      if (key === "children") return;
      if(key === 'style') {
        Object.entries(value).forEach(([style,value]) => {
      DOMElement.style[style] = value;
        })
      }else{
      DOMElement[key] = value;
    }
    });
    
    props.children?.forEach((child) => {
  if (Array.isArray(child)) {
    DOMElement.append(...child.map((el) => createDOMElement(el)));
  } else {
    if (child == null) return; 
    if (typeof child === "string" || typeof child === "number") {
      DOMElement.append(document.createTextNode(child));
      return;
    }
    DOMElement.append(createDOMElement(child));
  }
});

   }


    return DOMElement;
  }
  const DOMElement = createDOMElement(reactElement);
  rootElement.innerHTML = ''
  if (Array.isArray(DOMElement)) {
    rootElement.append(...DOMElement);
  } else {
    rootElement.append(DOMElement);
  }

}

export default {
  render,
};
