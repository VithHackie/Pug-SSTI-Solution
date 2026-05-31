const meta = {
  type: 'problem',
  hasSuggestions: true,
  fixable: true,
};

function create(context) {
  return {
    CallExpression(node){
      if(node.callee.type == "MemberExpression" && node.callee.object.name === "pug" && node.callee.property.name == "compile"){
        console.log(node)
      if(node.arguments[0].type === "BinaryExpression" && node.arguments[0].operator === "+"){
         context.report({node, message:"Use of pug.compile with catenation is not recommended at all. Due to vulnerablity of SSTI. Instead use pug.render to pass data in a object"})
         }
       }
     }
   };
}

module.exports = {meta, create}