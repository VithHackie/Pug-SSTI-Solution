const meta = {
  type: 'problem',
  hasSuggestions: true,
  fixable: true,
};

function create(context) {
  return {
    Identifier(node){
    if(node.name === "replace" && node.parent.object.name === "template"){
         console.log(node.parent.object.name)
           context.report({node, message:"Use of replace is not recommended for the transfer of data from backend to frontend due to SSTI Vulnerblity Issue. Instead pass a object with the data to tranfer user's data"})
         }
     }
   };
}
module.exports = {meta, create}