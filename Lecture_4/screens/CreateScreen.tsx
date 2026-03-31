import {useEffect, useState} from 'react';
import {View, Text, Image} from 'react-native';
import { FloatingAction } from 'react-native-floating-action';
import { FlatList } from 'react-native-gesture-handler';
import { AppButton, InputWithLabel, PickerWithLabel } from '../UI';
let common = require('../CommonData')

let SQLite = require('react-native-sqlite-storage');

let db = SQLite.openDatabase(
    {name: 'db.sqlite', createFromLocation: '~db.sqlite'},
    () => console.log('Database opened successfully'),
    (error: any) => console.log(error),
);

const CreateScreen=({route}: any)=>{
    const {refresh} = route.params || {};
    const _insert = () => {
        db.executeSql("INSERT INTO students(name, email, state) VALUES(?,?,?)", [name, email, state],(result: any)=>{
            console.log("inserted") 
            console.log(result), (error: any)=>{
                console.log(error);
            };
        },);
    };

    const [name, setName] = useState<any>('');
    const [email, setEmail] = useState<any>('');
    const [state, setState] = useState<any>('01');
    return(
        <View>
            <InputWithLabel label={"Name"} value={name} onChangeText={(input:any)=>{setName(input)}}/>
            <InputWithLabel label={"Email"} value={email} onChangeText={(input:any)=>{setEmail(input)}}/>
            <PickerWithLabel label='State' items={common.states} selectedValue={state} onValueChange={(input: any) => setState(input)}/>
            <AppButton title={"Add"} onPress={_insert}/>
        </View>
    )
}

export default CreateScreen;