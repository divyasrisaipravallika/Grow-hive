// import React from 'react';
// import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { useFonts, Poppins_700Bold, Poppins_400Regular } from '@expo-google-fonts/poppins';

// export const COLORS = {
//   primary: '#34e3b0',
//   secondary: '#2563eb',
//   accent: '#F472B6',
//   background: '#f6fbfa',
//   card: '#fff',
//   text: '#23272F',
//   muted: '#6b7280',
//   shadow: '#e0e7ef',
//   logoBlue: '#2563eb',
//   logoGreen: '#34e3b0',
// };

// const bookmarkedCourses = [
//   {
//     id: '1',
//     title: 'Learn Web Development',
//     time: '2h 30m',
//     tutor: 'Sudha',
//     learners: 24,
//     image: require('../assets/user.png'),
//   },
//   {
//     id: '2',
//     title: 'Learn JavaScript',
//     time: '3h 15m',
//     tutor: 'Srujana',
//     learners: 36,
//     image: require('../assets/user.png'),
//   },
//   {
//     id: '3',
//     title: 'Learn Mobile App Dev',
//     time: '4h 45m',
//     tutor: 'Reethu',
//     learners: 18,
//     image: require('../assets/user.png'),
//   },
//   {
//     id: '4',
//     title: 'UI/UX Design Basics',
//     time: '5h 20m',
//     tutor: 'Rohitha',
//     learners: 42,
//     image: require('../assets/user.png'),
//   },
//   {
//     id: '5',
//     title: 'UI/UX Design Basics',
//     time: '5h 20m',
//     tutor: 'Alekhya',
//     learners: 42,
//     image: require('../assets/user.png'),
//   },
// ];

// const SavedScreen = ({ navigation }) => {
//   let [fontsLoaded] = useFonts({
//     Poppins_700Bold,
//     Poppins_400Regular,
//   });

//   if (!fontsLoaded) {
//     return <ActivityIndicator size="large" style={{ flex: 1, marginTop: 100 }} />;
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.heading}>Bookmarks</Text>
//       <FlatList
//         data={bookmarkedCourses}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Image source={item.image} style={styles.image} />
//             <View style={styles.cardContent}>
//               <Text style={styles.title}>{item.title}</Text>
//               <Text style={styles.tutor}>- {item.tutor}</Text>
//               <Text style={styles.time}>{item.time}</Text>
//               <View style={styles.learnerRow}>
//                 <Ionicons name="person-circle-outline" size={24} color="#999" />
//                 <Text style={styles.learners}>{item.learners} learners</Text>
//               </View>
//             </View>
//             <TouchableOpacity>
//               <Ionicons name="bookmark" size={24} color={COLORS.primary} />
//             </TouchableOpacity>
//           </View>
//         )}
//       />
//     </View>
//   );
// };

// export default SavedScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//     paddingTop: 20,
//   },
//   heading: {
//     fontSize: 22,
//     fontFamily: 'Poppins_700Bold',
//     textAlign: 'center',
//     marginBottom: 20,
//     marginTop: 30,
//     color: COLORS.secondary,
//   },
//   card: {
//     backgroundColor: COLORS.card,
//     marginHorizontal: 16,
//     marginBottom: 16,
//     padding: 12,
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 2,
//     shadowColor: COLORS.shadow,
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//   },
//   image: {
//     width: 50,
//     height: 50,
//     borderRadius: 8,
//     marginRight: 12,
//   },
//   cardContent: {
//     flex: 1,
//   },
//   title: {
//     fontFamily: 'Poppins_400Regular',
//     fontWeight: 'normal',
//     color: COLORS.text,
//     fontSize: 14,
//   },
//   tutor: {
//     fontFamily: 'Poppins_400Regular',
//     color: COLORS.muted,
//     fontSize: 12,
//   },
//   time: {
//     fontFamily: 'Poppins_400Regular',
//     color: COLORS.muted,
//     fontSize: 12,
//   },
//   learnerRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 4,
//   },
//   learners: {
//     fontFamily: 'Poppins_400Regular',
//     marginLeft: 4,
//     fontSize: 12,
//     color: COLORS.text,
//   },
// });



import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
  Modal,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import Carousel from "react-native-reanimated-carousel";
import * as SecureStore from "expo-secure-store";
import {
  useFonts,
  Poppins_700Bold,
  Poppins_400Regular,
  Poppins_600SemiBold,
} from "@expo-google-fonts/poppins";
import { createStackNavigator } from "@react-navigation/stack";
import axios from "axios";

import DomainScreen from "./DomainScreen";
import { COLORS, CAROUSEL_DATA } from "./constants";
import styles from "./HomeStyles.js";
import DomainProfileScreen from "./DomainProfileScreen";

import { IP } from "../Config/config";
const API_BASE_URL = `${IP}/api/auth`;

const { width } = Dimensions.get("window");

function LearnerAvatars({ avatars, count }) {
  return (
    <View style={styles.avatarsRow}>
      <View style={styles.avatarsStack}>
        {avatars &&
          avatars
            .slice(0, 2)
            .map((uri, idx) => (
              <Image
                key={idx}
                source={{ uri }}
                style={[
                  styles.avatarImage,
                  idx !== 0 && styles.avatarImageOverlap,
                ]}
                onError={() => console.log("Avatar image failed to load:", uri)}
                defaultSource={require("../assets/Wallet.jpg")}
              />
            ))}
      </View>
      <Text style={styles.avatarsCount}>{count} Domain Experts</Text>
    </View>
  );
}

function CourseCard({ course, onPress, onBookmarkToggle }) {
  // Debug logging for course data
  // console.log("CourseCard course data:", JSON.stringify(course, null, 2));

  // Get the title with fallback options
  const courseTitle =
    course.title ||
    course.name ||
    course.domain ||
    course.courseName ||
    "Untitled Course";

  const [bookmarked, setBookmarked] = useState(course.bookmarked || false);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={styles.courseCard}>
        <Image
          source={{ uri: course.image }}
          style={styles.courseImage}
          onError={() =>
            console.log("Course image failed to load:", course.image)
          }
        />
        <View style={{ flex: 1 }}>
          <View style={styles.courseCardHeader}>
            <View style={styles.courseTitleContainer}>
              <Text style={styles.courseTitle}>{courseTitle}</Text>
            </View>
          </View>
          <View style={styles.courseCardFooter}>
            <LearnerAvatars
              avatars={course.learnersAvatars || []}
              count={course.learners || 0}
            />
            <TouchableOpacity
              onPress={async () => {
                try {
                  const userId = await SecureStore.getItemAsync("userId");
                  const domain = course.domain || course.name || course.title;

                  const response = await axios.post(`${IP}/api/bookmarks/toggle`, {
                    userId,
                    domain,
                  });

                  // Update local state
                  setBookmarked(response.data.bookmarked);
                  
                  // Notify parent component to refresh the list
                  if (onBookmarkToggle) {
                    onBookmarkToggle(course.id, response.data.bookmarked);
                  }
                  
                  console.log("Updated bookmark state:", response.data.bookmarked);
                } catch (error) {
                  console.error("Bookmark toggle failed:", error.message);
                  Alert.alert("Error", "Unable to update bookmark.");
                }
              }}
            >
              {/* <MaterialCommunityIcons
                name={bookmarked ? "bookmark" : "bookmark-outline"}
                size={22}
                color={bookmarked ? COLORS.secondary : "#bdbdbd"}
                style={styles.bookmarkIcon}
              /> */}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function AllCoursesModal({ visible, onClose, courses, navigation, loading }) {
  // Filter to show only bookmarked courses in modal too
  const bookmarkedCourses = courses.filter(course => course.bookmarked);

  return (
    <Modal visible={visible} animationType="slide">
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 10,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={[styles.sectionTitle, { fontSize: 20 }]}>
            Bookmarked Domains
          </Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={[styles.sectionAction, { fontSize: 16 }]}>Close</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View
            style={[
              styles.centeredContainer,
              { flex: 1, justifyContent: "center" },
            ]}
          >
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={{ marginTop: 10, color: "#666" }}>
              Loading bookmarked domains...
            </Text>
          </View>
        ) : (
          <ScrollView
            style={{ flex: 1, marginTop: 10 }}
            showsVerticalScrollIndicator={false}
          >
            <View style={{ paddingHorizontal: 20, paddingBottom: 30 }}>
              {bookmarkedCourses && bookmarkedCourses.length > 0 ? (
                <>
                  <Text
                    style={{ color: "#666", fontSize: 14, marginBottom: 15 }}
                  >
                    Found {bookmarkedCourses.length} bookmarked domains
                  </Text>
                  {bookmarkedCourses.map((course, index) => {
                    console.log(
                      `Rendering course ${index}:`,
                      JSON.stringify(course, null, 2)
                    );

                    // Get the title with fallback options
                    const courseTitle =
                      course.title ||
                      course.name ||
                      course.domain ||
                      course.courseName ||
                      "Untitled Course";

                    return (
                      <CourseCard
                        key={course.id || `course-${index}`}
                        course={course}
                        onPress={() => {
                          console.log(
                            "Course pressed - Full object:",
                            JSON.stringify(course, null, 2)
                          );
                          console.log(
                            "Course title being passed:",
                            courseTitle
                          );
                          console.log("Course ID being passed:", course.id);

                          onClose();
                          navigation.navigate("DomainScreen", {
                            domain: "Web Development",
                            domainId: "web-development",
                            courseData: course,
                          });
                        }}
                      />
                    );
                  })}
                </>
              ) : (
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    paddingTop: 50,
                  }}
                >
                  <Text
                    style={{ color: "#666", fontSize: 16, textAlign: "center" }}
                  >
                    No bookmarked domains found.
                  </Text>
                  <Text
                    style={{
                      color: "#999",
                      fontSize: 14,
                      textAlign: "center",
                      marginTop: 10,
                    }}
                  >
                    Bookmark some domains to see them here.
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </Modal>
  );
}

function HomeScreen({ navigation }) {
  const [fontsLoaded] = useFonts({
    Poppins_700Bold,
    Poppins_400Regular,
    Poppins_600SemiBold,
  });

  const [showAll, setShowAll] = useState(false);
  const [courses, setCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allCoursesLoading, setAllCoursesLoading] = useState(false);
  const [userName, setUserName] = useState("Learner");

  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const fetchUserLearningDomains = async () => {
    try {
      setLoading(true);
      const userId = await SecureStore.getItemAsync("userId");

      if (!userId) {
        console.warn("User ID not found in SecureStore");
        return;
      }

      // 1. Fetch learning domains
      const res = await axios.get(
        `${API_BASE_URL}/user-learning-domains/${userId}`
      );

      setUserName(res.data.userName || "Learner");
      const domains = res.data.domains || [];

      // 2. Fetch bookmarked domains
      const bookmarksRes = await axios.get(`${IP}/api/bookmarks/user/${userId}`);
      const bookmarkedDomains = bookmarksRes.data.bookmarkedDomains || [];

      // 3. Merge bookmarked status
      const mergedDomains = domains.map((domain) => ({
        ...domain,
        bookmarked: bookmarkedDomains.includes(
          domain.domain || domain.name || domain.title
        ),
      }));

      console.log("Merged domains with bookmark status:", mergedDomains);

      setCourses(mergedDomains);
    } catch (err) {
      console.error(
        "Fetch error:",
        err.response?.status,
        err.response?.data || err.message
      );
      Alert.alert("Error", "Could not load your learning domains.");
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserLearningDomains();
  }, [refreshTrigger]);

  // Add focus listener to refresh data when user returns to screen
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchUserLearningDomains();
    });

    return unsubscribe;
  }, [navigation]);

  const handleBookmarkToggle = async (courseId, isBookmarked) => {
    try {
      // Update the courses state immediately for instant UI feedback
      setCourses(prevCourses => 
        prevCourses.map(course => 
          course.id === courseId 
            ? { ...course, bookmarked: isBookmarked }
            : course
        )
      );
      
      // Also update allCourses if needed
      setAllCourses(prevCourses => 
        prevCourses.map(course => 
          course.id === courseId 
            ? { ...course, bookmarked: isBookmarked }
            : course
        )
      );

      // Trigger a refresh to ensure data consistency with server
      setTimeout(() => {
        setRefreshTrigger(prev => prev + 1);
      }, 500);

    } catch (error) {
      console.error("Error handling bookmark toggle:", error);
      // Revert the optimistic update on error
      setCourses(prevCourses => 
        prevCourses.map(course => 
          course.id === courseId 
            ? { ...course, bookmarked: !isBookmarked }
            : course
        )
      );
    }
  };

  const fetchAllDomains = async () => {
    try {
      setAllCoursesLoading(true);
      console.log("Fetching all domains...");
      const res = await axios.get(`${API_BASE_URL}/all-domains`);
      console.log("All Domains Response:", JSON.stringify(res.data, null, 2));

      // Ensure we're setting an array
      const domainsData = Array.isArray(res.data) ? res.data : [];
      console.log(
        "Processed domains data:",
        JSON.stringify(domainsData, null, 2)
      );

      setAllCourses(domainsData);

      if (domainsData.length === 0) {
        console.warn("No domains returned from API");
      }
    } catch (err) {
      console.error(
        "Error fetching all domains:",
        err.response?.status,
        err.response?.data || err.message
      );
      Alert.alert("Error", "Failed to load all domains.");
      setAllCourses([]);
    } finally {
      setAllCoursesLoading(false);
    }
  };

  if (!fontsLoaded) return <View style={styles.screenBackground} />;

  // Filter courses to show only bookmarked ones
  const bookmarkedCourses = courses.filter(course => course.bookmarked);
  const previewCourses = bookmarkedCourses.slice(0, 3);

  return (
    <View style={styles.screenBackground}>
      <ScrollView
        style={[styles.scrollView, { marginTop: 0 }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[styles.greetingContainer, { marginTop: 12, paddingTop: 50 }]}
        >
          <Text style={styles.greetingText}>Hello, {userName}!</Text>
          <Text style={styles.greetingSubText}>Together, We Thrive.</Text>
        </View>

        {loading ? (
          <View style={styles.centeredContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={{ marginTop: 10, color: "#666" }}>
              Loading your bookmarked domains...
            </Text>
          </View>
        ) : (
          <View style={styles.coursesContainer}>
            {previewCourses.length > 0 ? (
              previewCourses.map((course) => {
                // Get the title with fallback options
                const courseTitle =
                  course.title ||
                  course.name ||
                  course.domain ||
                  course.courseName ||
                  "Untitled Course";

                console.log(
                  "Rendering preview course:",
                  JSON.stringify(course, null, 2)
                );
                console.log("Using title:", courseTitle);

                return (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onBookmarkToggle={handleBookmarkToggle}
                    onPress={() => {
                      console.log("Preview course pressed:", course);
                      navigation.navigate("Domain", {
                        domainTitle: courseTitle,
                        domainId: course.id || `course-${course.id}`,
                        courseData: course,
                      });
                    }}
                  />
                );
              })
            ) : (
              <View style={styles.centeredContainer}>
                <Text style={{ color: "#666", fontSize: 16 }}>
                  No bookmarked domains found.
                </Text>
                <Text style={{ color: "#999", fontSize: 14, marginTop: 5 }}>
                  Bookmark some domains to see them appear here.
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <AllCoursesModal
        visible={showAll}
        onClose={() => setShowAll(false)}
        courses={allCourses}
        navigation={navigation}
        loading={allCoursesLoading}
      />
    </View>
  );
}

const Stack = createStackNavigator();

export default function HomeStackScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Domain"
        component={DomainScreen}
        options={{ title: "Domain Profiles", headerShown: false }}
      />
      <Stack.Screen
        name="DomainProfileScreen"
        component={DomainProfileScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}