import {useEffect, useState} from 'react';
import {View, Text, Image} from 'react-native';
import { FloatingAction } from 'react-native-floating-action';
import { FlatList } from 'react-native-gesture-handler';
let common = require('../CommonData')

let SQLite = require('react-native-sqlite-storage');

let db = SQLite.openDatabase(
    {name: 'db.sqlite', createFromLocation: '~db.sqlite'},
    () => console.log('Database opened successfully'),
    (error: any) => console.log(error),
);

const HomeScreen = ({navigation}:any) => {

    const _query2 = () => {
        db.transaction((tx:any)=>{
            tx.executeSql(
                'select * from students',
                [],
                (tx:any, results:any)=>{
                    console.log(results.rows.raw());
                    setStudents(results.rows.raw());
                },
                (tx:any, error:any)=>{
                    console.log(error);
                },
            );
        })
    };

    const _query = () => {
            db.executeSql(
                'select * from students',
                [],
                (results:any)=>{
                    console.log(results.rows.raw());
                    setStudents(results.rows.raw());
                },
                (error:any)=>{
                    console.log(error);
                },
            );
        };

    const [students, setStudents] = useState<any>([]);

    useEffect(() => {
        _query();
    }, []);

    return (
        <View style={{margin: 10, flex: 1}}>
            <FlatList data={students} renderItem={({item}) => {return (
                <View style={{margin: 10, borderBottomWidth: 2, borderRadius: 10, paddingLeft: 10, backgroundColor: '#cadb0b'}}>
                    <Text style={{fontSize: 25}}>{item.name}</Text>
                    <Text>{item.email}</Text>
                    <Text>{common.getValue(common.states, item.state)}</Text>
                </View>
            )}} />
                <FloatingAction actions={action} overrideWithAction={true} onPressItem={(name: any)=>{if(name=="add"){
                    navigation.navigate('Create', {refresh: _query});
                }}}/>
        </View>
    );
};

const action = [
    {text: "Add", name:'add', icon: require('../icons/add_icon.png')},
];

export default HomeScreen;