/* Shared by Node and the browser. Change these constants to extend the tracker. */
(function(root,factory){typeof module==='object'?module.exports=factory():root.QuoteStatusConfig=factory();})(this,function(){
  return Object.freeze({statuses:Object.freeze(['Pending','Approved','Deployed/Delivered']),changeRoles:Object.freeze(['admin']),defaultStatus:'Pending'});
});
