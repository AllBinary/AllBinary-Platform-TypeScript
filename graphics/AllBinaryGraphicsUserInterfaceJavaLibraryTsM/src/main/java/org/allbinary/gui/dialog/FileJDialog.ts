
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

        


            import { Object } from '../../../../java/lang/Object.js';
        
//not plain js import { ARunnable } 
const ARunnable = globalThis.org.allbinary.thread.ARunnable;
type ARunnable<T = any, U = any> = typeof ARunnable extends abstract new (...args: any[]) => infer Instance ? Instance : typeof ARunnable;

import { File } from '../../../../java/io/File.js';
//not GWT import const File

//not plain js import { LogUtil } 
const LogUtil = globalThis.org.allbinary.logic.communication.log.LogUtil;
type LogUtil<T = any, U = any> = typeof LogUtil extends abstract new (...args: any[]) => infer Instance ? Instance : typeof LogUtil;

import { EventQueue } from '../../../../java/awt/EventQueue.js';
//not GWT import const EventQueue

import { Frame } from '../../../../java/awt/Frame.js';
//not GWT import const Frame

import { ActionEvent } from '../../../../java/awt/event/ActionEvent.js';
//not GWT import const ActionEvent

import { ActionListener } from '../../../../java/awt/event/ActionListener.js';
//not GWT import const ActionListener

import { JDialog } from '../../../../javax/swing/JDialog.js';
//not GWT import const JDialog

import { JFileChooser } from '../../../../javax/swing/JFileChooser.js';
//not GWT import const JFileChooser

import { JFrame } from '../../../../javax/swing/JFrame.js';
//not GWT import const JFrame

import { WindowConstants } from '../../../../javax/swing/WindowConstants.js';
//not GWT import const WindowConstants

import { GroupLayout } from '../../../../org/jdesktop/layout/GroupLayout.js';
//not GWT import const GroupLayout

















                                        
        //Current folder imports from return types, extended types, and scope (deduplicated)
        import { FileJDialogListenerInterface } from './FileJDialogListenerInterface.js';
//sameFolderImports - not GWT import - same folder const FileJDialogListenerInterface

export class FileJDialog extends JDialog {
        

    public static main(args: string[]){
EventQueue.invokeLater(new class extends ARunnable
                                {
                                
    public run(){
new FileJDialog(new JFrame(), true).setVisible(true);
    
}

                                }());
    
}


    readonly logUtil: LogUtil = LogUtil.getInstance()!;

    private finishedListenerInterface: FileJDialogListenerInterface;

    public constructor(...args: any[]) {
        
        const index: number = args.length === 0 ? 0 : args.length === 2 ? 1 : -1;
    const superArguments = (args: any[], index: number): any[] => {
        
            if(index === 0) {
            return [];
            }
        
            if(index === 1) {
            const parent = args[0];
            const modal = args[1];
            return [parent, modal];
            }
        
            return []; };
        //@ts-ignore
        super(...superArguments(args, index));if(index === 0) {
            
            this.constructor$FileJDialog$0();
            
        }
        else if(index === 1) {
            
            this.constructor$FileJDialog$1(args[0], args[1]);
            
        }
        
    }
    
    private constructor$FileJDialog$0(): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.initComponents();
    
this.getJFileChooser1()!.setMultiSelectionEnabled(true);
    

    }
    
    private constructor$FileJDialog$1(parent: Frame, modal: boolean): void {
        

                            //For kotlin this is before the body of the constructor.
                    
this.initComponents();
    
this.getJFileChooser1()!.setMultiSelectionEnabled(true);
    

    }
    
    public addFinishedListener(finishedListenerInterface: FileJDialogListenerInterface){
this.finishedListenerInterface= finishedListenerInterface;
    
}


    initComponents(){
this.jFileChooser1= new JFileChooser();
    
setDefaultCloseOperation(WindowConstants.DISPOSE_ON_CLOSE);
    
this.jFileChooser1!.addActionListener(((outer$FileJDialog: any) => new class extends Object 
                                {
                                
    public actionPerformed(evt: ActionEvent){
outer$FileJDialog!.jFileChooser1ActionPerformed(evt);
    
}

                                }())(this));
    

    let layout: GroupLayout = new GroupLayout(getContentPane());;
    
getContentPane()!.setLayout(layout);
    
layout.setHorizontalGroup(layout.createParallelGroup(GroupLayout.LEADING)!.add(GroupLayout.TRAILING, layout.createSequentialGroup()!.addContainerGap(GroupLayout.DEFAULT_SIZE, 32767)!.add(this.jFileChooser1, GroupLayout.PREFERRED_SIZE, GroupLayout.DEFAULT_SIZE, GroupLayout.PREFERRED_SIZE)!.addContainerGap()));
    
layout.setVerticalGroup(layout.createParallelGroup(GroupLayout.LEADING)!.add(layout.createSequentialGroup()!.addContainerGap()!.add(this.jFileChooser1, GroupLayout.PREFERRED_SIZE, 357, GroupLayout.PREFERRED_SIZE)!.addContainerGap(GroupLayout.DEFAULT_SIZE, 32767)));
    
pack();
    
}


    jFileChooser1ActionPerformed(evt: ActionEvent){
this.logUtil!.putF("Starting Action Command: " +evt.getActionCommand(), this, "ActionPerformed");
    

    let files: File[] = this.getJFileChooser1()!.getSelectedFiles()!;;
    

                        if(evt.getActionCommand() == this.getJFileChooser1()!.CANCEL_SELECTION)
                        
                                    {
                                    this.setVisible(false);
    

                                    }
                                

                        if(evt.getActionCommand() == this.getJFileChooser1()!.APPROVE_SELECTION)
                        
                                    {
                                    
                        if(files != 
                                    null
                                 && files.length > 0)
                        
                                    {
                                    this.finishedListenerInterface!.onFiles(files);
    

                                    }
                                

                                    }
                                
}


    public getJFileChooser1(): JFileChooser{



                        //if statement needs to be on the same line and ternary does not work the same way.
                        return this.jFileChooser1;
    
}


    public setJFileChooser1(jFileChooser1: JFileChooser){
this.jFileChooser1= jFileChooser1;
    
}


    private jFileChooser1: JFileChooser;

}

