let handlers;
export function configureUI(next){handlers=next;}
export function render(...args){return handlers.render(...args);}
export function paint(...args){return handlers.paint(...args);}
