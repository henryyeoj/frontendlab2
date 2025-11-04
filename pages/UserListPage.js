import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { View, Text, FlatList, Button, Alert, ActivityIndicator} from 'react-native';


export default function UserListPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('http://192.168.30.113:8000/registration/api/users/')
            .then((response) => {
                setUsers(response.data);
            })
            .catch((error) => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);
    if (loading) {
        return (
            <View>
                <ActivityIndicator size="large" color="#2b17a5" />
                <Text>Loading users...</Text>
            </View>
        );
    }

    const handleDelete =(id) => {
        Alert.alert(
            "Confirm Delete",
            "Are you sure you want to delete this user?",
            [
                {text: "Cancel", style: "cancel"},
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        axios
                        .delete(`http://192.168.30.113:8000/registration/api/users/${id}/`)
                        .then(() => {
                            Alert.alert("Success", "User deleted successfully");
                        })
                        .catch((err)=>{
                            console.error(err);
                            Alert.alert("Error", "Failed to delete user");
                        });
                    },
                },
            ]
        );
    };

    return (
        <View>
            <Text>Welcome to users list</Text>
            <FlatList 
            data={users}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({item}) => (
                <View>
                    <Text>{item.last_name} {item.first_name}</Text>
                    <Text>Password: {item.password}</Text>
                    <Text>Email: {item.email}</Text>
                    <Text>Gender: {item.gender}</Text>
                    <Text>-----------------------------</Text>
                    <Button
                    title="Edit"
                    />
                    <Button
                    title="Delete"
                    onPress={() => handleDelete(item.id)}
                    />
                </View>
            )}/>
        </View>
    )

}