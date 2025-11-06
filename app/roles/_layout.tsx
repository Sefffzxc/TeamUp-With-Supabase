import { Stack } from 'expo-router';

export default function RolesLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,   
        headerTitle: '',      
        title: '',            
      }}
    >
      <Stack.Screen name="ApplyRoleScreen" />
      <Stack.Screen name="ApplyRoleForm" />
      <Stack.Screen name="RoleApplicationSuccess" />
    </Stack>
  );
}

