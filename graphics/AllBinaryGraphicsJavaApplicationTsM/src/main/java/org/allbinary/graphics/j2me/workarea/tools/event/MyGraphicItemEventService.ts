
        /*
                * 
                *  AllBinary Open License Version 1
                *  Copyright (c) 2011 AllBinary
                *  
                *  By agreeing to this license you and any business entity you represent are
                *  legally bound to the AllBinary Open License Version 1 legal agreement.
                *  
                *  You may obtain the AllBinary Open License Version 1 legal agreement from
                *  AllBinary or the root directory of AllBinary's AllBinary Platform repository.
                *  
                *  Created By: Travis Berthelot  
        */
        
        /* Generated Code Do Not Modify */

        


            import { Object } from '../../../../../../../java/lang/Object.js';
        
            //import { Class } from '../../../../../../../java/lang/Class.js';
            const Class = (globalThis.java?.lang?.Class ?? class {}) as typeof globalThis.java.lang.Class;
            type Class<T = any, U = any> = typeof Class extends abstract new (...args: any[]) => infer Instance ? Instance : typeof Class;
        
            import { Exception } from '../../../../../../../java/lang/Exception.js';
        
import { EventListener } from '../../../../../../../java/util/EventListener.js';
//not GWT import const EventListener

import { EventListenerList } from '../../../../../../../javax/swing/event/EventListenerList.js';
//not GWT import const EventListenerList

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { MyGraphicItemEventListener } from './MyGraphicItemEventListener.js';
//sameFolderImports - not GWT import - same folder const MyGraphicItemEventListener
import { MyGraphicItemEvent } from './MyGraphicItemEvent.js';
//sameFolderImports - not GWT import - same folder const MyGraphicItemEvent

function jr$scmp(a: any, b: any): number { const size = globalThis.Math.min(a.length, b.length); for (let i = 0; i < size; i++) { const c = a.charCodeAt(i) - b.charCodeAt(i); if (c !== 0) return c; } return a.length - b.length; }

export class MyGraphicItemEventService
            extends Object
         {
        

    private static listenerList: EventListenerList = new EventListenerList();

    public static DELETE: string = "delete";

    public static DESELECT: string = "deselect";

    public static SELECT: string = "select";

    public static DUPLICATE: string = "duplicate";

    public static ROTATE: string = "rotate";
//@Synchronized //TWB - This is not allowed for TypeScript native. Instead use Coroutine logic instead.

    public static addListener(listener: MyGraphicItemEventListener){
MyGraphicItemEventService.listenerList!.add(listener.constructor as Class<any><any> as Class<EventListener><any>, listener as EventListener);
    
}

//@Synchronized //TWB - This is not allowed for TypeScript native. Instead use Coroutine logic instead.

    public static removeListener(listener: MyGraphicItemEventListener){
MyGraphicItemEventService.listenerList!.remove(listener.constructor as Class<any><any> as Class<EventListener><any>, listener as EventListener);
    
}


                //@Throws(Exception.constructor)
            //@Synchronized //TWB - This is not allowed for TypeScript native. Instead use Coroutine logic instead.

    public static fire(evt: MyGraphicItemEvent){

    let listeners: any[] = MyGraphicItemEventService.listenerList!.getListenerList()!;;
    




                        for (
    let i: number = 0;i < listeners.length; i= i +2 | 0)
        {

                        if(listeners[i] == listeners[i +1]!.constructor)
                        
                                    {
                                    
                        if(jr$scmp(evt.getCommand(), MyGraphicItemEventService.SELECT) == 0)
                        
                                    {
                                    (listeners[i +1]! as MyGraphicItemEventListener).highlight(evt);
    

                                    }
                                
                             else 
                        if(jr$scmp(evt.getCommand(), MyGraphicItemEventService.DESELECT) == 0)
                        
                                    {
                                    (listeners[i +1]! as MyGraphicItemEventListener).deselect(evt);
    

                                    }
                                
                             else 
                        if(jr$scmp(evt.getCommand(), MyGraphicItemEventService.DELETE) == 0)
                        
                                    {
                                    (listeners[i +1]! as MyGraphicItemEventListener).delete(evt);
    

                                    }
                                
                             else 
                        if(jr$scmp(evt.getCommand(), MyGraphicItemEventService.DUPLICATE) == 0)
                        
                                    {
                                    (listeners[i +1]! as MyGraphicItemEventListener).duplicate(evt);
    

                                    }
                                
                             else 
                        if(jr$scmp(evt.getCommand(), MyGraphicItemEventService.ROTATE) == 0)
                        
                                    {
                                    (listeners[i +1]! as MyGraphicItemEventListener).rotate(evt);
    

                                    }
                                

                                    }
                                
}

}


private constructor (){

            super();
        }


}

