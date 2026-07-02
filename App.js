// Blueprint of what is required to be created

/**
 * 
 * <div id="parent">
 *   <div id="child">
 *   <h1>I'm an h1 tag</h1>
 *   <h2>I'm an h2 tag</h2>
 *   </div>
 * </div>
 * 
 * 
 */

// When we use React.createElement it usually creates an object and that object takes three elements,
// first the type of the element , second the attributes of the element and the third is the different children of the element

// It is when we do root.render() , then only the object is converted into HTML and displayed on the screen.
const parent = React.createElement("div", {id: "parent"} , 
               [React.createElement("div",{"id": "child"},
               [
                React.createElement("h1",{},"I'm an h1 tag"),
                React.createElement("h2",{},"I'm an h2 tag")               
            ]            
            ) , React.createElement("div",{"id": "child2"},
               [
                React.createElement("h1",{},"I'm an h1 tag"),
                React.createElement("h2",{},"I'm an h2 tag")               
            ]            
            ) ]           
            );

console.log(parent);
const heading = React.createElement("h1" , {
id: "heading",
xyz: "abc"
} , "Hello World from React2");

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);

// when doing root.render react will replace the existing content of the root element with the new content that is the parent element.


