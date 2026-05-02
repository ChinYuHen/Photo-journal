// Project 01: Photo Journal
// Combines Activities 01-03: Introduction, Components, State Management

import { useState } from 'react';
import { StyleSheet, View, FlatList, Text, TextInput, SafeAreaView, Image, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ActionButton from './components/ActionButton';
import EntryCard from './components/EntryCard';

export default function App() {
  // State management from Activity 03
  const [entries, setEntries] = useState([
    {
      id: '1',
      title: 'Sunset at the Beach',
      caption: 'Beautiful colors over the Pacific Ocean. The sky turned orange and purple as the sun disappeared.',
      imageUrl: 'https://picsum.photos/id/104/200/300',
      date: new Date().toLocaleDateString(),
    },
    {
      id: '2',
      title: 'Coffee & Code',
      caption: 'Building React Native apps all morning at my favorite coffee shop.',
      imageUrl: 'https://picsum.photos/id/0/200/300',
      date: new Date().toLocaleDateString(),
    },
  ]);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');

  // FIXED: addEntry function - only requires title and caption
  const addEntry = () => {
    console.log('Adding entry...', { newTitle, newCaption });

    // 1. Validate that title and caption are not empty
    if (!newTitle.trim()) {
      Alert.alert('Validation Error', 'Please enter a title');
      return;
    }

    if (!newCaption.trim()) {
      Alert.alert('Validation Error', 'Please enter a caption');
      return;
    }

    // 2. Create new entry object with default image
    const newEntry = {
      id: Date.now().toString(), // Unique ID based on timestamp
      title: newTitle.trim(),
      caption: newCaption.trim(),
      imageUrl: 'https://picsum.photos/id/20/200/300', // Default image
      date: new Date().toLocaleDateString(),
    };

    // 3. Add to entries array using setEntries
    setEntries([newEntry, ...entries]); // Add new entry at the beginning

    // 4. Clear form inputs
    setNewTitle('');
    setNewCaption('');

    // 5. Hide form
    setShowAddForm(false);

    // Show success message
    Alert.alert('Success', 'Your journal entry has been added!');
  };

  // Implemented: deleteEntry function
  const deleteEntry = (id) => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedEntries = entries.filter(entry => entry.id !== id);
            setEntries(updatedEntries);

            if (selectedEntry && selectedEntry.id === id) {
              setSelectedEntry(null);
            }

            Alert.alert('Deleted', 'Entry has been removed');
          }
        }
      ]
    );
  };

  // View entry detail function
  const viewEntry = (entry) => {
    setSelectedEntry(entry);
  };

  // Go back to list function
  const backToList = () => {
    setSelectedEntry(null);
    setShowAddForm(false);
  };

  // DETAIL VIEW - Shows when an entry is selected
  if (selectedEntry) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <ActionButton title="← Back" onPress={backToList} variant="secondary" />
          <ActionButton
            title="Delete"
            onPress={() => deleteEntry(selectedEntry.id)}
            variant="danger"
          />
        </View>
        <Image source={{ uri: selectedEntry.imageUrl }} style={styles.detailImage} />
        <Text style={styles.detailTitle}>{selectedEntry.title}</Text>
        <Text style={styles.detailCaption}>{selectedEntry.caption}</Text>
        <Text style={styles.detailDate}>{selectedEntry.date}</Text>
        <StatusBar style="auto" />
      </SafeAreaView>
    );
  }

  // ADD ENTRY FORM - Shows when adding new entry
  if (showAddForm) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Add New Entry</Text>
          <ActionButton title="Cancel" onPress={backToList} variant="secondary" />
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.label}>Title</Text>
          <TextInput
            placeholder="Enter a title for your memory"
            value={newTitle}
            onChangeText={setNewTitle}
            style={styles.input}
          />

          <Text style={styles.label}>Caption</Text>
          <TextInput
            placeholder="Write your thoughts..."
            value={newCaption}
            onChangeText={setNewCaption}
            multiline
            numberOfLines={4}
            style={[styles.input, styles.multilineInput]}
          />

          <View style={styles.formButtons}>
            <ActionButton
              title="Cancel"
              onPress={backToList}
              variant="secondary"
            />
            <ActionButton
              title="Save Entry"
              onPress={addEntry}
            />
          </View>
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    );
  }

  // LIST VIEW - Default view showing all entries
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📸 My Photo Journal</Text>
        <Text style={styles.headerSubtitle}>{entries.length} {entries.length === 1 ? 'memory' : 'memories'}</Text>
      </View>

      {/* Empty state - from Activity 03 pattern */}
      {entries.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No journal entries yet</Text>
          <Text style={styles.emptySubtext}>Tap "New Entry" to start your photo journey!</Text>
        </View>
      )}

      {/* List of entries - from Activity 03 FlatList pattern */}
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EntryCard entry={item} onPress={() => viewEntry(item)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Footer with New Entry button */}
      <View style={styles.footer}>
        <ActionButton
          title="+ New Entry"
          onPress={() => setShowAddForm(true)}
        />
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 100,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
  // Detail view styles
  detailImage: {
    width: '100%',
    height: 300,
  },
  detailTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 16,
  },
  detailCaption: {
    fontSize: 16,
    color: '#666',
    paddingHorizontal: 16,
    lineHeight: 24,
  },
  detailDate: {
    fontSize: 14,
    color: '#999',
    padding: 16,
  },
  // Form styles
  formContainer: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
    marginBottom: 16,
  },
  multilineInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
});